'use client';

import { useEffect, useState, useCallback } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatPrice, formatPercent, getChangeColor } from '@/lib/utils';
import { useAppStore } from '@/lib/store';

export function TokenBanner({ direction = 'left' }) {
  const [tokens, setTokens] = useState([]);
  const { openTradePage } = useAppStore();

  useEffect(() => {
    async function fetchTokens() {
      try {
        const res  = await fetch('/api/tokens/trending?limit=20');
        const data = await res.json();
        setTokens(data.tokens ?? []);
      } catch {
        // API handles fallback
      }
    }
    fetchTokens();
    const interval = setInterval(fetchTokens, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleTokenClick = useCallback(async (token) => {
    try {
      const res  = await fetch(`/api/tokens/overview?address=${token.address}`);
      const data = await res.json();
      if (data.data) {
        openTradePage(data.data);
      }
    } catch {
      openTradePage({ ...token, marketCap: 0, fdv: 0, decimals: 9 });
    }
  }, [openTradePage]);

  if (!tokens.length) return <BannerSkeleton />;

  const doubled = [...tokens, ...tokens];

  return (
    <div className="ticker-wrapper w-full overflow-hidden bg-chad-dark border-y border-chad-border/50 py-2 relative">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-chad-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-chad-dark to-transparent z-10 pointer-events-none" />

      <div className={`ticker-track flex gap-6 w-max ${direction === 'left' ? 'animate-ticker' : 'animate-ticker-reverse'}`}>
        {doubled.map((token, i) => (
          <button
            key={`${token.address}-${i}`}
            onClick={() => handleTokenClick(token)}
            className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-chad-card cursor-pointer transition-colors group flex-shrink-0"
          >
            <div className="w-5 h-5 rounded-full overflow-hidden bg-chad-muted flex-shrink-0">
              {token.logoURI ? (
                <img
                  src={token.logoURI}
                  alt={token.symbol}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[8px] font-bold text-chad-yellow">
                  {token.symbol.slice(0, 2)}
                </div>
              )}
            </div>

            <span className="text-xs font-mono font-semibold text-chad-text group-hover:text-chad-yellow transition-colors">
              ${token.symbol}
            </span>
            <span className="text-xs font-mono text-chad-sub">
              {formatPrice(token.price)}
            </span>
            <span className={`text-xs font-mono font-semibold ${getChangeColor(token.priceChange24h)} flex items-center gap-0.5`}>
              {token.priceChange24h >= 0
                ? <TrendingUp className="w-3 h-3" />
                : <TrendingDown className="w-3 h-3" />
              }
              {formatPercent(token.priceChange24h)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function BannerSkeleton() {
  return (
    <div className="w-full bg-chad-dark border-y border-chad-border/50 py-2">
      <div className="flex gap-6 px-4 animate-pulse">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0">
            <div className="w-5 h-5 rounded-full bg-chad-muted" />
            <div className="w-12 h-3 rounded bg-chad-muted" />
            <div className="w-16 h-3 rounded bg-chad-muted" />
            <div className="w-12 h-3 rounded bg-chad-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
