'use client';

import { ExternalLink, Twitter, Globe, Copy } from 'lucide-react';
import { formatPrice, formatLargeNumber, formatPercent, getChangeBg, shortenAddress } from '@/lib/utils';
import toast from 'react-hot-toast';

export function TokenInfo({ token }) {
  const copyAddress = () => {
    navigator.clipboard.writeText(token.address);
    toast.success('Address copied!');
  };

  const stats = [
    { label: 'Price',      value: formatPrice(token.price) },
    { label: 'Market Cap', value: token.marketCap ? '$' + formatLargeNumber(token.marketCap) : 'N/A' },
    { label: 'Volume 24h', value: '$' + formatLargeNumber(token.volume24h) },
    { label: 'Liquidity',  value: token.liquidity ? '$' + formatLargeNumber(token.liquidity) : 'N/A' },
    { label: 'FDV',        value: token.fdv ? '$' + formatLargeNumber(token.fdv) : 'N/A' },
    { label: 'Holders',    value: token.holder ? formatLargeNumber(token.holder) : 'N/A' },
  ];

  const changes = [
    { label: '1H',  value: token.priceChange1h ?? 0 },
    { label: '6H',  value: token.priceChange6h ?? 0 },
    { label: '24H', value: token.priceChange24h },
  ];

  return (
    <div className="border-b border-chad-border p-4">
      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-chad-muted overflow-hidden flex-shrink-0">
            {token.logoURI ? (
              <img
                src={token.logoURI}
                alt={token.symbol}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm font-bold text-chad-yellow">
                {token.symbol.slice(0, 2)}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg text-chad-text">{token.symbol}</span>
              <span className="text-xs text-chad-sub">{token.name}</span>
            </div>
            <button
              onClick={copyAddress}
              className="flex items-center gap-1 text-[10px] font-mono text-chad-sub hover:text-chad-yellow transition-colors"
            >
              <Copy className="w-2.5 h-2.5" />
              {shortenAddress(token.address, 6)}
            </button>
          </div>
        </div>

        {/* External links */}
        <div className="flex items-center gap-2">
          <a
            href={`https://solscan.io/token/${token.address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-chad-card border border-chad-border hover:border-chad-yellow/40 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-chad-sub" />
          </a>
          {token.metadata?.extensions?.twitter && (
            <a
              href={token.metadata.extensions.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-chad-card border border-chad-border hover:border-chad-yellow/40 transition-colors"
            >
              <Twitter className="w-3.5 h-3.5 text-chad-sub" />
            </a>
          )}
          {token.metadata?.extensions?.website && (
            <a
              href={token.metadata.extensions.website}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-chad-card border border-chad-border hover:border-chad-yellow/40 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-chad-sub" />
            </a>
          )}
        </div>
      </div>

      {/* Price + change badges */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono font-bold text-2xl text-chad-text">{formatPrice(token.price)}</span>
        <div className="flex gap-2">
          {changes.map((c) => (
            <span key={c.label} className={`text-[11px] font-semibold px-2 py-0.5 rounded ${getChangeBg(c.value)}`}>
              {c.label}: {formatPercent(c.value)}
            </span>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-[10px] text-chad-sub uppercase tracking-wider mb-0.5">{s.label}</div>
            <div className="text-xs font-mono font-semibold text-chad-text">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
