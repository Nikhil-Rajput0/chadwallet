'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePrivy, useSolanaWallets } from '@privy-io/react-auth';
import { Connection, VersionedTransaction, PublicKey } from '@solana/web3.js';
import toast from 'react-hot-toast';
import { Settings, ChevronDown, ArrowUpDown } from 'lucide-react';
import {
  getSwapQuote,
  buildSwapTransaction,
  SOL_MINT,
  formatPriceImpact,
  toRawAmount,
  toUiAmount,
} from '@/lib/jupiter';
import { formatPrice, formatLargeNumber } from '@/lib/utils';
import { useAppStore } from '@/lib/store';

const QUICK_AMOUNTS_SOL  = [0.1, 0.5, 1, 5];
const SLIPPAGE_OPTIONS   = [0.5, 1, 2, 5];

export function TradePanel({ token }) {
  const { authenticated, login }  = usePrivy();
  const { wallets }               = useSolanaWallets();
  const { tradeMode, setTradeMode, slippage, setSlippage } = useAppStore();

  const [inputAmount,   setInputAmount]   = useState('');
  const [quote,         setQuote]         = useState(null);
  const [quoteLoading,  setQuoteLoading]  = useState(false);
  const [swapping,      setSwapping]      = useState(false);
  const [showSettings,  setShowSettings]  = useState(false);
  const [solBalance,    setSolBalance]    = useState(null);

  const wallet  = wallets[0];
  const isBuy   = tradeMode === 'buy';

  const inputMint     = isBuy ? SOL_MINT : token.address;
  const outputMint    = isBuy ? token.address : SOL_MINT;
  const inputDecimals = isBuy ? 9 : token.decimals;
  const outputDecimals= isBuy ? token.decimals : 9;
  const inputSymbol   = isBuy ? 'SOL' : token.symbol;
  const outputSymbol  = isBuy ? token.symbol : 'SOL';

  // Fetch SOL balance
  useEffect(() => {
    if (!wallet?.address) return;
    const rpc  = process.env.NEXT_PUBLIC_ALCHEMY_RPC_URL ?? 'https://api.mainnet-beta.solana.com';
    const conn = new Connection(rpc, 'confirmed');
    conn.getBalance(new PublicKey(wallet.address))
      .then((b) => setSolBalance(b / 1e9))
      .catch(() => {});
  }, [wallet?.address]);

  // Debounced quote fetch
  const fetchQuote = useCallback(async (amount) => {
    if (!amount || parseFloat(amount) <= 0) { setQuote(null); return; }
    setQuoteLoading(true);
    try {
      const rawAmount = toRawAmount(parseFloat(amount), inputDecimals);
      const q = await getSwapQuote(inputMint, outputMint, rawAmount, Math.round(slippage * 100));
      setQuote(q);
    } catch {
      setQuote(null);
    } finally {
      setQuoteLoading(false);
    }
  }, [inputMint, outputMint, inputDecimals, slippage]);

  useEffect(() => {
    const timer = setTimeout(() => fetchQuote(inputAmount), 500);
    return () => clearTimeout(timer);
  }, [inputAmount, fetchQuote]);

  // Execute swap
  const handleSwap = useCallback(async () => {
    if (!authenticated) { login(); return; }
    if (!wallet || !quote) return;

    setSwapping(true);
    const toastId = toast.loading(`${isBuy ? 'Buying' : 'Selling'} ${token.symbol}...`);
    try {
      const rpc  = process.env.NEXT_PUBLIC_ALCHEMY_RPC_URL ?? 'https://api.mainnet-beta.solana.com';
      const conn = new Connection(rpc, 'confirmed');

      const txBase64 = await buildSwapTransaction(quote, wallet.address);
      if (!txBase64) throw new Error('Failed to build transaction');

      const txBytes  = Buffer.from(txBase64, 'base64');
      const tx       = VersionedTransaction.deserialize(txBytes);
      const signedTx = await wallet.signTransaction(tx);
      const rawTx    = signedTx.serialize();

      const sig = await conn.sendRawTransaction(rawTx, { maxRetries: 3, skipPreflight: false });
      await conn.confirmTransaction(sig, 'confirmed');

      toast.success(
        <div>
          <div className="font-semibold">{isBuy ? 'Bought' : 'Sold'} {token.symbol}!</div>
          <a
            href={`https://solscan.io/tx/${sig}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-chad-yellow underline"
          >
            View on Solscan
          </a>
        </div>,
        { id: toastId, duration: 6000 }
      );
      setInputAmount('');
      setQuote(null);
    } catch (err) {
      toast.error(err?.message ?? 'Swap failed', { id: toastId });
    } finally {
      setSwapping(false);
    }
  }, [authenticated, wallet, quote, token, isBuy, login]);

  const outputAmount = quote ? toUiAmount(quote.outAmount, outputDecimals) : null;
  const priceImpact  = quote ? formatPriceImpact(quote.priceImpactPct) : null;

  return (
    <div className="flex flex-col h-full bg-chad-dark">
      {/* Buy / Sell tabs */}
      <div className="flex border-b border-chad-border">
        <button
          onClick={() => setTradeMode('buy')}
          className={`flex-1 py-3 text-sm font-bold transition-colors ${
            isBuy ? 'text-chad-green border-b-2 border-chad-green' : 'text-chad-sub hover:text-chad-text'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setTradeMode('sell')}
          className={`flex-1 py-3 text-sm font-bold transition-colors ${
            !isBuy ? 'text-chad-red border-b-2 border-chad-red' : 'text-chad-sub hover:text-chad-text'
          }`}
        >
          Sell
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Token display */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-chad-muted overflow-hidden">
              {token.logoURI && (
                <img src={token.logoURI} alt={token.symbol} className="w-full h-full object-cover" />
              )}
            </div>
            <span className="text-sm font-semibold text-chad-text">${token.symbol}</span>
          </div>
          <div className="text-xs text-chad-sub font-mono">{formatPrice(token.price)}</div>
        </div>

        {/* Input amount */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs text-chad-sub">You pay ({inputSymbol})</label>
            {solBalance !== null && isBuy && (
              <button
                onClick={() => setInputAmount((solBalance * 0.95).toFixed(4))}
                className="text-[10px] text-chad-yellow hover:underline"
              >
                Max: {solBalance.toFixed(4)} SOL
              </button>
            )}
          </div>
          <div className="relative">
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 rounded-xl bg-chad-black border border-chad-border text-chad-text text-lg font-mono focus:outline-none focus:border-chad-yellow/50 pr-16"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-chad-sub font-semibold">
              {inputSymbol}
            </span>
          </div>

          {/* Quick buy amounts */}
          {isBuy && (
            <div className="grid grid-cols-4 gap-1.5">
              {QUICK_AMOUNTS_SOL.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setInputAmount(amt.toString())}
                  className="py-1.5 rounded-lg bg-chad-card border border-chad-border text-[11px] text-chad-sub hover:border-chad-yellow/40 hover:text-chad-yellow transition-colors"
                >
                  {amt} SOL
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Arrow divider */}
        <div className="flex items-center justify-center">
          <div className="w-8 h-8 rounded-lg bg-chad-card border border-chad-border flex items-center justify-center">
            <ArrowUpDown className="w-4 h-4 text-chad-sub" />
          </div>
        </div>

        {/* Output amount */}
        <div className="space-y-1">
          <label className="text-xs text-chad-sub">You receive ({outputSymbol})</label>
          <div className="relative">
            <div className="w-full px-4 py-3 rounded-xl bg-chad-black border border-chad-border min-h-[52px] flex items-center">
              {quoteLoading ? (
                <div className="w-24 h-5 bg-chad-muted rounded animate-pulse" />
              ) : outputAmount !== null ? (
                <span className="text-lg font-mono text-chad-text">
                  {outputAmount.toLocaleString('en-US', { maximumFractionDigits: 6 })}
                </span>
              ) : (
                <span className="text-chad-muted font-mono text-lg">0.00</span>
              )}
              <span className="absolute right-4 text-sm text-chad-sub font-semibold">{outputSymbol}</span>
            </div>
          </div>
        </div>

        {/* Quote details */}
        {quote && priceImpact && (
          <div className="rounded-xl bg-chad-black border border-chad-border p-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-chad-sub">Price Impact</span>
              <span className={priceImpact.color}>{priceImpact.value}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-chad-sub">Slippage</span>
              <span className="text-chad-text">{slippage}%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-chad-sub">Route</span>
              <span className="text-chad-text">Jupiter {quote.routePlan?.length ?? 1} hop</span>
            </div>
          </div>
        )}

        {/* Slippage settings */}
        <div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-1.5 text-xs text-chad-sub hover:text-chad-text transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            Slippage: {slippage}%
            <ChevronDown className={`w-3 h-3 transition-transform ${showSettings ? 'rotate-180' : ''}`} />
          </button>
          {showSettings && (
            <div className="mt-2 flex gap-1.5">
              {SLIPPAGE_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSlippage(s)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    slippage === s
                      ? 'bg-chad-yellow/10 border-chad-yellow text-chad-yellow'
                      : 'bg-chad-card border-chad-border text-chad-sub hover:border-chad-yellow/30'
                  }`}
                >
                  {s}%
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Swap button */}
        <button
          onClick={handleSwap}
          disabled={swapping || (authenticated && (!quote || !inputAmount))}
          className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
            !authenticated
              ? 'bg-chad-yellow text-chad-black hover:bg-yellow-400'
              : isBuy
                ? 'bg-chad-green text-white hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed'
                : 'bg-chad-red text-white hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed'
          } ${swapping ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {swapping ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Swapping...
            </span>
          ) : !authenticated ? (
            'Connect Wallet to Trade'
          ) : isBuy ? (
            `Buy ${token.symbol}`
          ) : (
            `Sell ${token.symbol}`
          )}
        </button>
      </div>
    </div>
  );
}
