import axios from 'axios';

const BASE_URL = 'https://public-api.birdeye.so';
const CHAIN = 'solana';

function getHeaders() {
  return {
    'X-API-KEY': process.env.BIRDEYE_API_KEY || process.env.NEXT_PUBLIC_BIRDEYE_API_KEY || '',
    'x-chain': CHAIN,
  };
}

export async function getTrendingTokens(limit = 20) {
  try {
    const res = await axios.get(`${BASE_URL}/defi/token_trending`, {
      headers: getHeaders(),
      params: { sort_by: 'rank', sort_type: 'asc', offset: 0, limit },
    });
    const items = res.data?.data?.items ?? [];
    return items.map((t, i) => ({
      address: t.address,
      symbol: t.symbol,
      name: t.name,
      logoURI: t.logoURI,
      price: t.price ?? 0,
      priceChange24h: t.priceChange24hPercent ?? 0,
      volume24h: t.v24hUSD ?? 0,
      liquidity: t.liquidity ?? 0,
      rank: i + 1,
    }));
  } catch (e) {
    console.error('BirdEye trending error:', e);
    return FALLBACK_TRENDING;
  }
}

export async function getTokenOverview(address) {
  try {
    const res = await axios.get(`${BASE_URL}/defi/token_overview`, {
      headers: getHeaders(),
      params: { address },
    });
    const d = res.data?.data;
    if (!d) return null;
    return {
      address: d.address,
      symbol: d.symbol,
      name: d.name,
      decimals: d.decimals,
      logoURI: d.logoURI,
      price: d.price ?? 0,
      priceChange24h: d.priceChange24hPercent ?? 0,
      priceChange1h: d.priceChange1hPercent ?? 0,
      priceChange6h: d.priceChange6hPercent ?? 0,
      volume24h: d.v24hUSD ?? 0,
      marketCap: d.mc ?? 0,
      liquidity: d.liquidity ?? 0,
      fdv: d.fdv ?? 0,
      holder: d.holder ?? 0,
      uniqueWallet24h: d.uniqueWallet24h ?? 0,
      trade24h: d.trade24h ?? 0,
    };
  } catch (e) {
    console.error('BirdEye token overview error:', e);
    return null;
  }
}

export async function getOHLCV(address, type = '1H', limit = 200) {
  try {
    const res = await axios.get(`${BASE_URL}/defi/ohlcv`, {
      headers: getHeaders(),
      params: { address, type, limit },
    });
    const items = res.data?.data?.items ?? [];
    return items.map((c) => ({
      unixTime: c.unixTime,
      open: c.o,
      high: c.h,
      low: c.l,
      close: c.c,
      volume: c.v,
    }));
  } catch (e) {
    console.error('BirdEye OHLCV error:', e);
    return [];
  }
}

export async function getTokenTrades(address, limit = 50) {
  try {
    const res = await axios.get(`${BASE_URL}/defi/txs/token`, {
      headers: getHeaders(),
      params: { address, offset: 0, limit, tx_type: 'swap', sort_type: 'desc' },
    });
    const items = res.data?.data?.items ?? [];
    return items.map((t) => ({
      txHash: t.txHash,
      blockUnixTime: t.blockUnixTime,
      side: t.side === 'sell' ? 'sell' : 'buy',
      from: { symbol: t.from?.symbol ?? '?', amount: t.from?.amount ?? 0, uiAmount: t.from?.uiAmount ?? 0 },
      to:   { symbol: t.to?.symbol ?? '?',   amount: t.to?.amount ?? 0,   uiAmount: t.to?.uiAmount ?? 0 },
      price: t.price ?? 0,
      priceUsd: t.priceUsd ?? 0,
      source: t.source ?? 'unknown',
      owner: t.owner ?? '',
    }));
  } catch (e) {
    console.error('BirdEye trades error:', e);
    return [];
  }
}

export async function getTokenHolders(address, limit = 20) {
  try {
    const res = await axios.get(`${BASE_URL}/v1/token/holder`, {
      headers: getHeaders(),
      params: { address, offset: 0, limit },
    });
    const items = res.data?.data?.items ?? [];
    return items.map((h, i) => ({
      address: h.owner,
      amount: h.amount,
      uiAmount: h.uiAmount,
      percentage: h.percentage,
      rank: i + 1,
    }));
  } catch (e) {
    console.error('BirdEye holders error:', e);
    return [];
  }
}

export async function getMultiPrice(addresses) {
  try {
    const res = await axios.get(`${BASE_URL}/defi/multi_price`, {
      headers: getHeaders(),
      params: { list_address: addresses.join(',') },
    });
    return res.data?.data ?? {};
  } catch (e) {
    console.error('BirdEye multi-price error:', e);
    return {};
  }
}

const FALLBACK_TRENDING = [
  { address: 'So11111111111111111111111111111111111111112',        symbol: 'SOL',    name: 'Solana',        price: 185.42,      priceChange24h: 3.2,   volume24h: 1200000000, liquidity: 500000000, rank: 1 },
  { address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',    symbol: 'USDC',   name: 'USD Coin',      price: 1.00,        priceChange24h: 0.01,  volume24h: 800000000,  liquidity: 300000000, rank: 2 },
  { address: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',    symbol: 'BONK',   name: 'Bonk',          price: 0.0000245,   priceChange24h: 12.5,  volume24h: 45000000,   liquidity: 20000000,  rank: 3 },
  { address: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',      symbol: 'JUP',    name: 'Jupiter',       price: 0.82,        priceChange24h: -2.1,  volume24h: 30000000,   liquidity: 50000000,  rank: 4 },
  { address: 'WENWENvqqNya429ubCdR81ZmD69brwQaaBYY6p3LCpk',      symbol: 'WEN',    name: 'Wen',           price: 0.000158,    priceChange24h: 8.7,   volume24h: 12000000,   liquidity: 5000000,   rank: 5 },
  { address: 'METAewgxyPbgwsseH8T16a39CQ5VyVxZi9zXiDPY18m',     symbol: 'META',   name: 'Metaplex',      price: 0.43,        priceChange24h: -5.3,  volume24h: 8000000,    liquidity: 15000000,  rank: 6 },
  { address: 'HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3',    symbol: 'PYTH',   name: 'Pyth Network',  price: 0.28,        priceChange24h: 1.9,   volume24h: 22000000,   liquidity: 40000000,  rank: 7 },
  { address: 'mb1eu7TzEc71KxDpsmsKoucSSuuoGLv1drys1oP2jh6',      symbol: 'MOBILE', name: 'Helium Mobile', price: 0.0065,      priceChange24h: 6.4,   volume24h: 5000000,    liquidity: 3000000,   rank: 8 },
];
