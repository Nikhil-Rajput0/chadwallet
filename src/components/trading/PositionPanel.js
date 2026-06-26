'use client';

import { useEffect, useState } from 'react';
import { usePrivy, useSolanaWallets } from '@privy-io/react-auth';
import { Connection, PublicKey } from '@solana/web3.js';
import { formatLargeNumber, shortenAddress } from '@/lib/utils';
import { Wallet, TrendingUp } from 'lucide-react';

export function PositionPanel({ token }) {
  const { authenticated, login } = usePrivy();
  const { wallets }              = useSolanaWallets();
  const [position, setPosition]  = useState(null);
  const [loading, setLoading]    = useState(false);

  const wallet = wallets[0];

  useEffect(() => {
    if (!wallet?.address || !authenticated) return;

    async function fetchPosition() {
      setLoading(true);
      try {
        const rpc    = process.env.NEXT_PUBLIC_ALCHEMY_RPC_URL ?? 'https://api.mainnet-beta.solana.com';
        const conn   = new Connection(rpc, 'confirmed');
        const pubkey = new PublicKey(wallet.address);

        const solLamports = await conn.getBalance(pubkey);
        const solBalance  = solLamports / 1e9;

        let tokenBalance = 0;
        try {
          const tokenAccounts = await conn.getParsedTokenAccountsByOwner(pubkey, {
            mint: new PublicKey(token.address),
          });
          if (tokenAccounts.value.length > 0) {
            tokenBalance =
              tokenAccounts.value[0].account.data.parsed.info.tokenAmount.uiAmount ?? 0;
          }
        } catch {
          // token account may not exist
        }

        setPosition({
          tokenBalance,
          valueUSD:   tokenBalance * token.price,
          solBalance,
        });
      } catch {
        setPosition(null);
      } finally {
        setLoading(false);
      }
    }

    fetchPosition();
  }, [wallet?.address, authenticated, token.address, token.price]);

  if (!authenticated) {
    return (
      <div className="p-4 flex flex-col items-center justify-center gap-3 border-t border-chad-border">
        <Wallet className="w-8 h-8 text-chad-sub" />
        <p className="text-xs text-chad-sub text-center">Connect wallet to see your position</p>
        <button
          onClick={login}
          className="px-4 py-2 rounded-xl bg-chad-yellow text-chad-black text-xs font-bold hover:bg-yellow-400 transition-colors"
        >
          Connect Wallet
        </button>
      </div>
    );
  }

  return (
    <div className="border-t border-chad-border p-4">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-chad-yellow" />
        <span className="text-xs font-semibold text-chad-text">Your Position</span>
        {wallet && (
          <span className="ml-auto text-[10px] font-mono text-chad-sub">
            {shortenAddress(wallet.address)}
          </span>
        )}
      </div>

      {loading ? (
        <div className="space-y-2">
          <div className="h-8 rounded-lg bg-chad-card animate-pulse" />
          <div className="h-8 rounded-lg bg-chad-card animate-pulse" />
        </div>
      ) : position ? (
        <div className="space-y-2">
          <div className="flex justify-between items-center p-2.5 rounded-lg bg-chad-black border border-chad-border">
            <div>
              <div className="text-[10px] text-chad-sub uppercase mb-0.5">{token.symbol}</div>
              <div className="text-sm font-mono font-semibold text-chad-text">
                {position.tokenBalance.toLocaleString('en-US', { maximumFractionDigits: 4 })}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-chad-sub uppercase mb-0.5">Value</div>
              <div className="text-sm font-mono font-semibold text-chad-yellow">
                ${formatLargeNumber(position.valueUSD)}
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center p-2.5 rounded-lg bg-chad-black border border-chad-border">
            <div>
              <div className="text-[10px] text-chad-sub uppercase mb-0.5">SOL Balance</div>
              <div className="text-sm font-mono font-semibold text-chad-text">
                {position.solBalance.toFixed(4)} SOL
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-chad-sub uppercase mb-0.5">≈ USD</div>
              <div className="text-sm font-mono font-semibold text-chad-sub">
                ${formatLargeNumber(position.solBalance * 185)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-xs text-chad-sub text-center">No position in {token.symbol}</p>
      )}
    </div>
  );
}
