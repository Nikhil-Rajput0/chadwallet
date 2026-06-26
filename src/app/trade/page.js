'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/landing/Navbar';
import { TokenBanner } from '@/components/landing/TokenBanner';
import { TrendingSidebar } from '@/components/trading/TrendingSidebar';
import { PriceChart } from '@/components/trading/PriceChart';
import { TokenInfo } from '@/components/trading/TokenInfo';
import { TradesHolders } from '@/components/trading/TradesHolders';
import { TradePanel } from '@/components/trading/TradePanel';
import { PositionPanel } from '@/components/trading/PositionPanel';
import { useAppStore } from '@/lib/store';

const SOL_ADDRESS = 'So11111111111111111111111111111111111111112';

function TradingPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { selectedToken, setSelectedToken } = useAppStore();
  const [loading, setLoading] = useState(true);

  const tokenAddress = searchParams.get('token') ?? SOL_ADDRESS;

  useEffect(() => {
    async function loadToken() {
      setLoading(true);
      try {
        const res  = await fetch(`/api/tokens/overview?address=${tokenAddress}`);
        const data = await res.json();
        if (data.data) setSelectedToken(data.data);
      } catch {
        // keep existing
      } finally {
        setLoading(false);
      }
    }
    if (!selectedToken || selectedToken.address !== tokenAddress) {
      loadToken();
    } else {
      setLoading(false);
    }
  }, [tokenAddress]);

  // Sync URL when token changes via sidebar
  useEffect(() => {
    if (selectedToken && selectedToken.address !== tokenAddress) {
      router.push(`/trade?token=${selectedToken.address}`, { scroll: false });
    }
  }, [selectedToken?.address]);

  const token = selectedToken;

  return (
    <main className="flex flex-col h-screen bg-chad-black overflow-hidden">
      <Navbar />

      <div className="mt-[72px]">
        <TokenBanner direction="left" />
      </div>

      {/* 3-column layout */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* LEFT - trending sidebar */}
        <div className="w-56 flex-shrink-0 hidden lg:block overflow-hidden">
          <TrendingSidebar />
        </div>

        {/* CENTER - chart + info + trades */}
        <div className="flex-1 flex flex-col overflow-hidden border-x border-chad-border min-w-0">
          {loading ? (
            <div className="border-b border-chad-border p-4">
              <div className="h-24 bg-chad-card rounded-xl animate-pulse" />
            </div>
          ) : token ? (
            <TokenInfo token={token} />
          ) : (
            <div className="p-4 text-chad-sub text-sm">Select a token to trade</div>
          )}

          <div className="flex-1 min-h-0 overflow-hidden border-b border-chad-border">
            {token
              ? <PriceChart address={token.address} symbol={token.symbol} />
              : <div className="w-full h-full flex items-center justify-center text-chad-sub text-sm">Select a token</div>
            }
          </div>

          <div className="h-64 flex-shrink-0 overflow-hidden">
            {token && <TradesHolders address={token.address} />}
          </div>
        </div>

        {/* RIGHT - trade + position */}
        <div className="w-72 flex-shrink-0 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-hidden min-h-0">
            {token
              ? <TradePanel token={token} />
              : <div className="flex items-center justify-center h-full text-chad-sub text-sm p-4 text-center">Select a token to start trading</div>
            }
          </div>
          {token && <PositionPanel token={token} />}
        </div>
      </div>

      <div className="flex-shrink-0">
        <TokenBanner direction="right" />
      </div>
    </main>
  );
}

export default function TradePage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center bg-chad-black">
        <div className="w-8 h-8 border-2 border-chad-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <TradingPageInner />
    </Suspense>
  );
}
