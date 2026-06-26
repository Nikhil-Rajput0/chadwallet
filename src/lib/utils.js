'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price) {
  if (price === 0) return '$0';
  if (price >= 1) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  }
  if (price < 0.000001) return '$' + price.toExponential(2);
  return '$' + parseFloat(price.toPrecision(4)).toString();
}

export function formatLargeNumber(num) {
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + 'B';
  if (num >= 1_000_000)     return (num / 1_000_000).toFixed(2) + 'M';
  if (num >= 1_000)         return (num / 1_000).toFixed(2) + 'K';
  return Number(num).toFixed(2);
}

export function formatPercent(pct, showSign = true) {
  const sign = pct >= 0 ? '+' : '';
  return `${showSign ? sign : ''}${Number(pct).toFixed(2)}%`;
}

export function shortenAddress(addr, chars = 4) {
  if (!addr) return '';
  return `${addr.slice(0, chars)}...${addr.slice(-chars)}`;
}

export function getChangeColor(change) {
  if (change > 0) return 'text-chad-green';
  if (change < 0) return 'text-chad-red';
  return 'text-chad-sub';
}

export function getChangeBg(change) {
  if (change > 0) return 'bg-chad-green/10 text-chad-green';
  if (change < 0) return 'bg-chad-red/10 text-chad-red';
  return 'bg-chad-muted/30 text-chad-sub';
}

export function timeAgo(unixTime) {
  const seconds = Math.floor(Date.now() / 1000) - unixTime;
  if (seconds < 60)    return `${seconds}s`;
  if (seconds < 3600)  return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
}

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
