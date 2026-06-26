'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { createChart, ColorType, CrosshairMode } from 'lightweight-charts';

const TIMEFRAMES = [
  { label: '1m',  value: '1m'  },
  { label: '5m',  value: '5m'  },
  { label: '15m', value: '15m' },
  { label: '1H',  value: '1H'  },
  { label: '4H',  value: '4H'  },
  { label: '1D',  value: '1D'  },
];

export function PriceChart({ address, symbol }) {
  const containerRef = useRef(null);
  const chartRef     = useRef(null);
  const seriesRef    = useRef(null);
  const [timeframe, setTimeframe] = useState('1H');
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(false);

  // Create chart once on mount
  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#12151C' },
        textColor: '#94A3B8',
      },
      grid: {
        vertLines: { color: '#1E2330' },
        horzLines: { color: '#1E2330' },
      },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: '#1E2330', textColor: '#94A3B8' },
      timeScale: { borderColor: '#1E2330', timeVisible: true, secondsVisible: false },
      width:  containerRef.current.clientWidth,
      height: containerRef.current.clientHeight || 300,
    });

    const series = chart.addCandlestickSeries({
      upColor:        '#22C55E',
      downColor:      '#EF4444',
      borderUpColor:  '#22C55E',
      borderDownColor:'#EF4444',
      wickUpColor:    '#22C55E',
      wickDownColor:  '#EF4444',
    });

    chartRef.current  = chart;
    seriesRef.current = series;

    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      chart.applyOptions({ width, height });
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      chart.remove();
    };
  }, []);

  // Fetch OHLCV data whenever address or timeframe changes
  const fetchData = useCallback(async () => {
    if (!seriesRef.current) return;
    setLoading(true);
    setError(false);
    try {
      const res  = await fetch(`/api/tokens/ohlcv?address=${address}&type=${timeframe}&limit=300`);
      const json = await res.json();
      const data = json.data ?? [];
      if (!data.length) { setError(true); return; }

      const candles = data
        .map((d) => ({ time: d.unixTime, open: d.open, high: d.high, low: d.low, close: d.close }))
        .sort((a, b) => a.time - b.time);

      seriesRef.current.setData(candles);
      chartRef.current?.timeScale().fitContent();
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [address, timeframe]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Auto-refresh every 30s
  useEffect(() => {
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <div className="flex flex-col h-full">
      {/* Timeframe selector */}
      <div className="flex items-center gap-1 p-3 border-b border-chad-border">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.value}
            onClick={() => setTimeframe(tf.value)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              timeframe === tf.value
                ? 'bg-chad-yellow text-chad-black'
                : 'text-chad-sub hover:text-chad-text hover:bg-chad-muted/30'
            }`}
          >
            {tf.label}
          </button>
        ))}
        <span className="ml-auto text-[10px] text-chad-sub font-mono">{symbol}/USD</span>
      </div>

      {/* Chart */}
      <div className="relative flex-1 min-h-[300px]">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-chad-card/80 z-10">
            <div className="w-6 h-6 border-2 border-chad-yellow border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center text-chad-sub text-sm">
            No chart data available
          </div>
        )}
        <div ref={containerRef} className="w-full h-full" />
      </div>
    </div>
  );
}
