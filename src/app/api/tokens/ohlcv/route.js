import { NextResponse } from 'next/server';
import { getOHLCV } from '@/lib/birdeye';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get('address');
  const type    = searchParams.get('type') ?? '1H';
  const limit   = parseInt(searchParams.get('limit') ?? '200');
  if (!address) return NextResponse.json({ error: 'address required' }, { status: 400 });
  const data = await getOHLCV(address, type, limit);
  return NextResponse.json({ data });
}
