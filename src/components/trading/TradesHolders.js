'use client';

import { useEffect, useState, useCallback } from 'react';
import { ArrowUpRight, ArrowDownLeft, ExternalLink } from 'lucide-react';
import { formatLargeNumber, shortenAddress, timeAgo } from '@/lib/utils';

export function TradesHolders({ address }) {
  const [tab, setTab]         = useState('trades');
  const [trades, setTrades]   = useState([]);
  const [holders, setHolders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch(`/api/trade?address=${address}&type=${tab}`);
      const json = await res.json();
      if (tab === 'trades') setTrades(json.data ?? []);
      else setHolders(json.data ?? []);
    } finally {
      setLoading(false);
    }
  }, [address, tab]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Auto-refresh live trades every 10s
  useEffect(() => {
    if (tab !== 'trades') return;
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [tab, fetchData]);

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-chad-border">
        {['trades', 'holders'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
              tab === t
                ? 'text-chad-yellow border-b-2 border-chad-yellow'
                : 'text-chad-sub hover:text-chad-text'
            }`}
          >
            {t === 'trades' ? '🔴 Live Trades' : '👥 Holders'}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col gap-1 p-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-10 rounded-lg bg-chad-card animate-pulse" />
            ))}
          </div>
        ) : tab === 'trades' ? (
          <TradesList trades={trades} />
        ) : (
          <HoldersList holders={holders} />
        )}
      </div>
    </div>
  );
}

function TradesList({ trades }) {
  if (!trades.length) return <Empty text="No recent trades" />;

  return (
    <div>
      <div className="grid grid-cols-[auto_1fr_auto_auto] gap-2 px-3 py-2 border-b border-chad-border/50 sticky top-0 bg-chad-dark">
        <span className="text-[10px] text-chad-sub uppercase">Type</span>
        <span className="text-[10px] text-chad-sub uppercase">Wallet</span>
        <span className="text-[10px] text-chad-sub uppercase text-right">Amount</span>
        <span className="text-[10px] text-chad-sub uppercase text-right">Time</span>
      </div>
      {trades.map((trade, i) => (
        <div
          key={`${trade.txHash}-${i}`}
          className="grid grid-cols-[auto_1fr_auto_auto] gap-2 items-center px-3 py-2.5 border-b border-chad-border/30 hover:bg-chad-card/50 transition-colors"
        >
          <span className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded ${
            trade.side === 'buy'
              ? 'bg-chad-green/10 text-chad-green'
              : 'bg-chad-red/10 text-chad-red'
          }`}>
            {trade.side === 'buy'
              ? <ArrowUpRight className="w-2.5 h-2.5" />
              : <ArrowDownLeft className="w-2.5 h-2.5" />
            }
            {trade.side.toUpperCase()}
          </span>

          <a
            href={`https://solscan.io/account/${trade.owner}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono text-chad-sub hover:text-chad-yellow transition-colors flex items-center gap-0.5"
            onClick={(e) => e.stopPropagation()}
          >
            {shortenAddress(trade.owner)}
            <ExternalLink className="w-2.5 h-2.5" />
          </a>

          <span className="text-[11px] font-mono text-chad-text text-right">
            ${formatLargeNumber(trade.to.uiAmount * (trade.priceUsd || 0))}
          </span>

          <span className="text-[10px] text-chad-sub text-right">
            {timeAgo(trade.blockUnixTime)}
          </span>
        </div>
      ))}
    </div>
  );
}

function HoldersList({ holders }) {
  if (!holders.length) return <Empty text="No holder data" />;

  const maxPct = holders[0]?.percentage ?? 1;

  return (
    <div>
      <div className="grid grid-cols-[auto_1fr_auto_auto] gap-2 px-3 py-2 border-b border-chad-border/50 sticky top-0 bg-chad-dark">
        <span className="text-[10px] text-chad-sub uppercase">#</span>
        <span className="text-[10px] text-chad-sub uppercase">Wallet</span>
        <span className="text-[10px] text-chad-sub uppercase text-right">Amount</span>
        <span className="text-[10px] text-chad-sub uppercase text-right">%</span>
      </div>
      {holders.map((holder) => (
        <div
          key={holder.address}
          className="grid grid-cols-[auto_1fr_auto_auto] gap-2 items-center px-3 py-2.5 border-b border-chad-border/30 hover:bg-chad-card/50 transition-colors relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 bg-chad-yellow/4"
            style={{ width: `${(holder.percentage / maxPct) * 100}%` }}
          />
          <span className="text-[10px] text-chad-sub z-10">{holder.rank}</span>
          <a
            href={`https://solscan.io/account/${holder.address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono text-chad-sub hover:text-chad-yellow transition-colors flex items-center gap-0.5 z-10"
          >
            {shortenAddress(holder.address)}
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
          <span className="text-[11px] font-mono text-chad-text text-right z-10">
            {formatLargeNumber(holder.uiAmount)}
          </span>
          <span className="text-[11px] font-mono text-chad-yellow text-right z-10">
            {holder.percentage.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
}

function Empty({ text }) {
  return (
    <div className="flex items-center justify-center h-32 text-chad-sub text-sm">{text}</div>
  );
}
