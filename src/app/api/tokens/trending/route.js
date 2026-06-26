import { NextResponse } from 'next/server';
import { getTrendingTokens } from '@/lib/birdeye';

export const revalidate = 60;

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get('limit') ?? '20');
  const tokens = await getTrendingTokens(limit);
  return NextResponse.json({ tokens });
}
