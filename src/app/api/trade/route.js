import { NextResponse } from 'next/server';
import { getTokenTrades, getTokenHolders } from '@/lib/birdeye';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get('address');
  const type    = searchParams.get('type') ?? 'trades';
  if (!address) return NextResponse.json({ error: 'address required' }, { status: 400 });

  if (type === 'holders') {
    const data = await getTokenHolders(address);
    return NextResponse.json({ data });
  }
  const data = await getTokenTrades(address);
  return NextResponse.json({ data });
}
