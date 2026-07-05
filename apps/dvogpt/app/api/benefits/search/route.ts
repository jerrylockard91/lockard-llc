import { NextRequest, NextResponse } from 'next/server';

import { runResourceSearch } from '@lockard/admin';
import { resourceSearchSchema } from '@lockard/admin';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const input = resourceSearchSchema.parse({
    ...body,
    category: 'BENEFITS'
  });

  const result = await runResourceSearch(input);
  return NextResponse.json({ ok: true, ...result });
}
