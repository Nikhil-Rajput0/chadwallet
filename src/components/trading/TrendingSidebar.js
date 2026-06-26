'use client';

import { useEffect, useState, useCallback } from 'react';
import { TrendingUp, TrendingDown, Flame, Search } from 'lucide-react';
import { formatPrice, formatPercent, getChangeBg } from '@/lib/utils';
import { useAppStore } from '@/lib/store';

export function TrendingSidebar() {
  const [tokens, setTokens]   = useState([]);
  const [search, setSearch]   = useState('');
  const [loading, setLoading] = useState(true);
  const { selectedToken, openTradePage } = useAppStore();

  const fetchTokens = useCallback(async () => {
    try {
      const res  = await fetch('/api/tokens/trending?limit=30');
      const data = await res.json();
      setTokens(data.tokens ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTokens();
    const interval = setInterval(fetchTokens, 15000);
    return () => clearInterval(interval);
  }, [fetchTokens]);

  const handleSelect = useCallback(async (token) => {
    try {
      const res  = await fetch(`/api/tokens/overview?address=${token.address}`);
      const data = await res.json();
      if (data.data) openTradePage(data.data);
    } catch {
      openTradePage({ ...token, decimals: 9, marketCap: 0, fdv: 0 });
    }
  }, [openTradePage]);

  const filtered = tokens.filter((t) =>
    t.symbol.toLowerCase().includes(search.toLowerCase()) ||
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-chad-dark border-r border-chad-border">
      {/* Header */}
      <div className="p-4 border-b border-chad-border">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-semibold text-chad-text">Trending</span>
          <span className="ml-auto text-[10px] text-chad-sub bg-chad-muted/40 px-2 py-0.5 rounded-full">LIVE</span>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-chad-sub" />
          <input
            type="text"
            placeholder="Search tokens..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs bg-chad-black border border-chad-border rounded-lg text-chad-text placeholder:text-chad-sub focus:outline-none focus:border-chad-yellow/40"
          />
        </div>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[1fr_auto] gap-2 px-4 py-2 border-b border-chad-border/50">
        <span className="text-[10px] text-chad-sub uppercase tracking-wider">Token</span>
        <span className="text-[10px] text-chad-sub uppercase tracking-wider text-right">24h</span>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col gap-1 p-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-chad-card animate-pulse" />
            ))}
          </div>
        ) : (
          filtered.map((token, i) => (
            <button
              key={token.address}
              onClick={() => handleSelect(token)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-chad-card transition-colors text-left ${
                selectedToken?.address === token.address
                  ? 'bg-chad-card border-l-2 border-chad-yellow'
                  : ''
              }`}
            >
              <span className="text-[10px] text-chad-sub w-4 flex-shrink-0">{i + 1}</span>

              <div className="w-7 h-7 rounded-full bg-chad-muted flex-shrink-0 overflow-hidden">
                {token.logoURI ? (
                  <img
                    src={token.logoURI}
                    alt={token.symbol}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[9px] font-bold text-chad-yellow">
                    {token.symbol.slice(0, 2)}
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-chad-text truncate">${token.symbol}</div>
                <div className="text-[10px] text-chad-sub">{formatPrice(token.price)}</div>
              </div>

              <div className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${getChangeBg(token.priceChange24h)} flex items-center gap-0.5`}>
                {token.priceChange24h >= 0
                  ? <TrendingUp className="w-2.5 h-2.5" />
                  : <TrendingDown className="w-2.5 h-2.5" />
                }
                {formatPercent(token.priceChange24h)}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
