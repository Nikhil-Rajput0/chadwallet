import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Trending tokens
  trendingTokens: [],
  setTrendingTokens: (tokens) => set({ trendingTokens: tokens }),

  // Selected token for trading
  selectedToken: null,
  setSelectedToken: (token) => set({ selectedToken: token }),

  // Trade panel state
  tradeMode: 'buy',
  setTradeMode: (mode) => set({ tradeMode: mode }),
  tradeAmount: '',
  setTradeAmount: (amount) => set({ tradeAmount: amount }),

  // Slippage
  slippage: 0.5,
  setSlippage: (s) => set({ slippage: s }),

  // UI state
  isTradePageOpen: false,
  openTradePage: (token) => set({ isTradePageOpen: true, selectedToken: token ?? null }),
  closeTradePage: () => set({ isTradePageOpen: false }),
}));
