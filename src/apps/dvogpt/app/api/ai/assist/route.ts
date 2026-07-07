import { NextRequest, NextResponse } from 'next/server';

import { generateAssistResponse } from '@lockard/admin';
import { assistSchema } from '@lockard/admin';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const input = assistSchema.parse(body);
  const result = await generateAssistResponse(input);

  return NextResponse.json({ ok: true, ...result });
}
