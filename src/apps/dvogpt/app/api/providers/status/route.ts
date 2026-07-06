import { NextResponse } from 'next/server';

import { getProviderStatus, ensureProviderCatalog, prisma } from '@lockard/admin';

export async function GET() {
  await ensureProviderCatalog();
  const providers = await prisma.resourceProvider.findMany({
    orderBy: { name: 'asc' }
  });

  return NextResponse.json({
    ok: true,
    env: getProviderStatus(),
    providers
  });
}
