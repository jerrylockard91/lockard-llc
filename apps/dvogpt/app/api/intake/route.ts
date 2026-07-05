import { NextRequest, NextResponse } from 'next/server';

import { saveIntake, intakeSchema } from '@lockard/admin';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const input = intakeSchema.parse(body);
  const result = await saveIntake(input);

  return NextResponse.json({ ok: true, ...result });
}
