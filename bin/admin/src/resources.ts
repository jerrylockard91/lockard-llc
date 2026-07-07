import { ProviderStatus, ProviderType, ResourceCategory, SearchStatus } from './prisma-types';

import { getProviderStatus } from './env';
import { toPrismaJson } from './json';
import { prisma } from './prisma';
import type { ResourceSearchInput } from './schemas';

type SearchResultItem = {
  title: string;
  description: string;
  category: ResourceCategory;
  providerKey: string;
  providerName: string;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
};

const staticGuidance: Record<ResourceCategory, SearchResultItem[]> = {
  HOUSING: [
    {
      title: 'Housing search intake ready',
      description: 'Zillow integration is scaffolded. Configure a housing data provider key to return live listing or region data.',
      category: ResourceCategory.HOUSING,
      providerKey: 'zillow',
      providerName: 'Zillow',
      metadata: { supports: ['region search', 'housing recommendations', 'affordability'] }
    }
  ],
  THERAPY: [
    {
      title: 'Therapist directory intake ready',
      description: 'Therapy and ESA-letter therapist workflows are modeled. Add a therapist directory provider to fetch licensed clinicians by state and specialty.',
      category: ResourceCategory.THERAPY,
      providerKey: 'therapist-directory',
      providerName: 'Therapist Directory',
      metadata: { supports: ['trauma-informed therapy', 'telehealth', 'ESA documentation'] }
    }
  ],
  BENEFITS: [
    {
      title: 'Benefits eligibility search ready',
      description: 'Benefits provider slot is reserved for SNAP, TANF, Medicaid, and local assistance resource lookups.',
      category: ResourceCategory.BENEFITS,
      providerKey: 'benefits-screening',
      providerName: 'Benefits Screening',
      metadata: { supports: ['SNAP', 'cash assistance', 'Medicaid', 'local aid'] }
    }
  ],
  LEGAL: [
    {
      title: 'Legal aid routing ready',
      description: 'Add a legal aid provider or local court dataset to return protection-order and filing support resources.',
      category: ResourceCategory.LEGAL,
      providerKey: 'legal-aid',
      providerName: 'Legal Aid',
      metadata: { supports: ['protective orders', 'court help', 'filing guidance'] }
    }
  ],
  SHELTER: [
    {
      title: 'Shelter and hotline routing ready',
      description: 'Shelter provider slot is reserved for emergency placement, hotline lookups, and local DV programs.',
      category: ResourceCategory.SHELTER,
      providerKey: 'shelter-network',
      providerName: 'Shelter Network'
    }
  ],
  SAFETY: [
    {
      title: 'Safety planning workflow ready',
      description: 'Use the AI assist endpoint for structured safety planning notes and human-reviewed action plans.',
      category: ResourceCategory.SAFETY,
      providerKey: 'dvogpt',
      providerName: 'dvoGPT'
    }
  ]
};

const providerSeed = [
  { key: 'openai', name: 'OpenAI', type: ProviderType.AI },
  { key: 'zillow', name: 'Zillow', type: ProviderType.HOUSING },
  { key: 'therapist-directory', name: 'Therapist Directory', type: ProviderType.THERAPY },
  { key: 'benefits-screening', name: 'Benefits Screening', type: ProviderType.BENEFITS },
  { key: 'legal-aid', name: 'Legal Aid', type: ProviderType.LEGAL },
  { key: 'shelter-network', name: 'Shelter Network', type: ProviderType.SHELTER }
] as const;

export async function ensureProviderCatalog() {
  const env = getProviderStatus();
  const statusByKey: Record<string, ProviderStatus> = {
    openai: env.ai ? ProviderStatus.ACTIVE : ProviderStatus.UNCONFIGURED,
    zillow: env.housing ? ProviderStatus.ACTIVE : ProviderStatus.UNCONFIGURED,
    'therapist-directory': env.therapists || env.easTherapists ? ProviderStatus.ACTIVE : ProviderStatus.UNCONFIGURED,
    'benefits-screening': env.benefits ? ProviderStatus.ACTIVE : ProviderStatus.UNCONFIGURED,
    'legal-aid': ProviderStatus.UNCONFIGURED,
    'shelter-network': ProviderStatus.UNCONFIGURED
  };

  await Promise.all(
    providerSeed.map((provider) =>
      prisma.resourceProvider.upsert({
        where: { key: provider.key },
        update: { status: statusByKey[provider.key] ?? ProviderStatus.UNCONFIGURED },
        create: {
          ...provider,
          status: statusByKey[provider.key] ?? ProviderStatus.UNCONFIGURED
        }
      })
    )
  );
}

function selectProviderKey(category: ResourceCategory) {
  switch (category) {
    case ResourceCategory.HOUSING:
      return 'zillow';
    case ResourceCategory.THERAPY:
      return 'therapist-directory';
    case ResourceCategory.BENEFITS:
      return 'benefits-screening';
    case ResourceCategory.LEGAL:
      return 'legal-aid';
    case ResourceCategory.SHELTER:
      return 'shelter-network';
    case ResourceCategory.SAFETY:
      return 'openai';
  }
}

function buildSearchResults(input: ResourceSearchInput): SearchResultItem[] {
  const base = staticGuidance[input.category];
  const locationBits = [input.location?.city, input.location?.state, input.location?.zipCode].filter(Boolean);
  const locationLabel = locationBits.length > 0 ? ` for ${locationBits.join(', ')}` : '';

  return base.map((item) => ({
    ...item,
    description: `${item.description}${locationLabel}. Query: ${input.query}.`
  }));
}

export async function runResourceSearch(input: ResourceSearchInput) {
  await ensureProviderCatalog();

  const providerKey = selectProviderKey(input.category);
  const provider = providerKey
    ? await prisma.resourceProvider.findUnique({ where: { key: providerKey } })
    : null;

  const search = await prisma.resourceSearch.create({
    data: {
      survivorProfileId: input.survivorProfileId,
      providerId: provider?.id,
      category: input.category,
      query: input.query,
      filters: toPrismaJson({
        location: input.location ?? null,
        ...(input.filters ?? {})
      })
    }
  });

  const results = buildSearchResults(input);

  const updated = await prisma.resourceSearch.update({
    where: { id: search.id },
    data: {
      status: SearchStatus.COMPLETED,
      resultCount: results.length,
      results: toPrismaJson(results)
    }
  });

  return {
    searchId: updated.id,
    provider: provider
      ? {
          key: provider.key,
          name: provider.name,
          status: provider.status
        }
      : null,
    results
  };
}
