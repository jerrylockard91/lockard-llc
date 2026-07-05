"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureProviderCatalog = ensureProviderCatalog;
exports.runResourceSearch = runResourceSearch;
const prisma_types_1 = require("./prisma-types");
const env_1 = require("./env");
const json_1 = require("./json");
const prisma_1 = require("./prisma");
const staticGuidance = {
    HOUSING: [
        {
            title: 'Housing search intake ready',
            description: 'Zillow integration is scaffolded. Configure a housing data provider key to return live listing or region data.',
            category: prisma_types_1.ResourceCategory.HOUSING,
            providerKey: 'zillow',
            providerName: 'Zillow',
            metadata: { supports: ['region search', 'housing recommendations', 'affordability'] }
        }
    ],
    THERAPY: [
        {
            title: 'Therapist directory intake ready',
            description: 'Therapy and ESA-letter therapist workflows are modeled. Add a therapist directory provider to fetch licensed clinicians by state and specialty.',
            category: prisma_types_1.ResourceCategory.THERAPY,
            providerKey: 'therapist-directory',
            providerName: 'Therapist Directory',
            metadata: { supports: ['trauma-informed therapy', 'telehealth', 'ESA documentation'] }
        }
    ],
    BENEFITS: [
        {
            title: 'Benefits eligibility search ready',
            description: 'Benefits provider slot is reserved for SNAP, TANF, Medicaid, and local assistance resource lookups.',
            category: prisma_types_1.ResourceCategory.BENEFITS,
            providerKey: 'benefits-screening',
            providerName: 'Benefits Screening',
            metadata: { supports: ['SNAP', 'cash assistance', 'Medicaid', 'local aid'] }
        }
    ],
    LEGAL: [
        {
            title: 'Legal aid routing ready',
            description: 'Add a legal aid provider or local court dataset to return protection-order and filing support resources.',
            category: prisma_types_1.ResourceCategory.LEGAL,
            providerKey: 'legal-aid',
            providerName: 'Legal Aid',
            metadata: { supports: ['protective orders', 'court help', 'filing guidance'] }
        }
    ],
    SHELTER: [
        {
            title: 'Shelter and hotline routing ready',
            description: 'Shelter provider slot is reserved for emergency placement, hotline lookups, and local DV programs.',
            category: prisma_types_1.ResourceCategory.SHELTER,
            providerKey: 'shelter-network',
            providerName: 'Shelter Network'
        }
    ],
    SAFETY: [
        {
            title: 'Safety planning workflow ready',
            description: 'Use the AI assist endpoint for structured safety planning notes and human-reviewed action plans.',
            category: prisma_types_1.ResourceCategory.SAFETY,
            providerKey: 'dvogpt',
            providerName: 'dvoGPT'
        }
    ]
};
const providerSeed = [
    { key: 'openai', name: 'OpenAI', type: prisma_types_1.ProviderType.AI },
    { key: 'zillow', name: 'Zillow', type: prisma_types_1.ProviderType.HOUSING },
    { key: 'therapist-directory', name: 'Therapist Directory', type: prisma_types_1.ProviderType.THERAPY },
    { key: 'benefits-screening', name: 'Benefits Screening', type: prisma_types_1.ProviderType.BENEFITS },
    { key: 'legal-aid', name: 'Legal Aid', type: prisma_types_1.ProviderType.LEGAL },
    { key: 'shelter-network', name: 'Shelter Network', type: prisma_types_1.ProviderType.SHELTER }
];
async function ensureProviderCatalog() {
    const env = (0, env_1.getProviderStatus)();
    const statusByKey = {
        openai: env.ai ? prisma_types_1.ProviderStatus.ACTIVE : prisma_types_1.ProviderStatus.UNCONFIGURED,
        zillow: env.housing ? prisma_types_1.ProviderStatus.ACTIVE : prisma_types_1.ProviderStatus.UNCONFIGURED,
        'therapist-directory': env.therapists || env.easTherapists ? prisma_types_1.ProviderStatus.ACTIVE : prisma_types_1.ProviderStatus.UNCONFIGURED,
        'benefits-screening': env.benefits ? prisma_types_1.ProviderStatus.ACTIVE : prisma_types_1.ProviderStatus.UNCONFIGURED,
        'legal-aid': prisma_types_1.ProviderStatus.UNCONFIGURED,
        'shelter-network': prisma_types_1.ProviderStatus.UNCONFIGURED
    };
    await Promise.all(providerSeed.map((provider) => prisma_1.prisma.resourceProvider.upsert({
        where: { key: provider.key },
        update: { status: statusByKey[provider.key] ?? prisma_types_1.ProviderStatus.UNCONFIGURED },
        create: {
            ...provider,
            status: statusByKey[provider.key] ?? prisma_types_1.ProviderStatus.UNCONFIGURED
        }
    })));
}
function selectProviderKey(category) {
    switch (category) {
        case prisma_types_1.ResourceCategory.HOUSING:
            return 'zillow';
        case prisma_types_1.ResourceCategory.THERAPY:
            return 'therapist-directory';
        case prisma_types_1.ResourceCategory.BENEFITS:
            return 'benefits-screening';
        case prisma_types_1.ResourceCategory.LEGAL:
            return 'legal-aid';
        case prisma_types_1.ResourceCategory.SHELTER:
            return 'shelter-network';
        case prisma_types_1.ResourceCategory.SAFETY:
            return 'openai';
    }
}
function buildSearchResults(input) {
    const base = staticGuidance[input.category];
    const locationBits = [input.location?.city, input.location?.state, input.location?.zipCode].filter(Boolean);
    const locationLabel = locationBits.length > 0 ? ` for ${locationBits.join(', ')}` : '';
    return base.map((item) => ({
        ...item,
        description: `${item.description}${locationLabel}. Query: ${input.query}.`
    }));
}
async function runResourceSearch(input) {
    await ensureProviderCatalog();
    const providerKey = selectProviderKey(input.category);
    const provider = providerKey
        ? await prisma_1.prisma.resourceProvider.findUnique({ where: { key: providerKey } })
        : null;
    const search = await prisma_1.prisma.resourceSearch.create({
        data: {
            survivorProfileId: input.survivorProfileId,
            providerId: provider?.id,
            category: input.category,
            query: input.query,
            filters: (0, json_1.toPrismaJson)({
                location: input.location ?? null,
                ...(input.filters ?? {})
            })
        }
    });
    const results = buildSearchResults(input);
    const updated = await prisma_1.prisma.resourceSearch.update({
        where: { id: search.id },
        data: {
            status: prisma_types_1.SearchStatus.COMPLETED,
            resultCount: results.length,
            results: (0, json_1.toPrismaJson)(results)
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
