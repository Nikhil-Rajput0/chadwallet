'use client';

import { usePrivy } from '@privy-io/react-auth';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, BarChart2 } from 'lucide-react';
import Link from 'next/link';

const STATS = [
  { label: 'Traders',        value: '50K+' },
  { label: 'Trades Executed', value: '2M+' },
  { label: 'Avg Execution',  value: '<1s' },
];

const FEATURES = [
  { icon: Zap,      label: 'Lightning Fast',  desc: 'Trade any Solana token in under a second' },
  { icon: BarChart2, label: 'Social Trading', desc: 'See what top traders are buying in real time' },
  { icon: Shield,   label: 'Self-Custody',    desc: 'You own your keys. No custodian risk' },
];

function AppleIcon() {
  return (
    <svg className="w-5 h-5 text-chad-text" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
      <path d="M3.18 23.76A2 2 0 0 1 2 22V2a2 2 0 0 1 1.18-1.82L14 12 3.18 23.76z" fill="#4285F4" />
      <path d="M17.52 8.35 5.3.53 14 12l3.52-3.65z" fill="#34A853" />
      <path d="M17.52 15.65 14 12 5.3 23.47l12.22-7.82z" fill="#FBBC05" />
      <path d="M21.3 10.15c.45.26.7.72.7 1.85s-.25 1.59-.7 1.85L17.52 15.65 14 12l3.52-3.65 3.78 1.8z" fill="#EA4335" />
    </svg>
  );
}

export function HeroSection() {
  const { login, authenticated } = usePrivy();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-16 px-6 hero-gradient overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-chad-yellow/5 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-chad-yellow/30 bg-chad-yellow/5 mb-8"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-chad-green animate-pulse-slow" />
        <span className="text-xs font-semibold text-chad-yellow tracking-widest uppercase">
          #1 Meme Coin Trading on Solana
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight max-w-5xl"
      >
        Trade like a <span className="text-gradient animate-glow">Chad.</span>
        <br />
        <span className="text-chad-sub text-4xl md:text-5xl lg:text-6xl font-normal">
          Win like a legend.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 text-center text-chad-sub text-lg md:text-xl max-w-xl leading-relaxed"
      >
        The fastest meme coin trading app on Solana. Catch launches early, trade instantly, and never hold the bag again.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        {authenticated ? (
          <Link href="/trade" className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-chad-yellow text-chad-black font-bold text-base hover:bg-yellow-400 transition-all glow-yellow">
            Start Trading <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <button onClick={login} className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-chad-yellow text-chad-black font-bold text-base hover:bg-yellow-400 transition-all glow-yellow">
            Get Started Free <ArrowRight className="w-4 h-4" />
          </button>
        )}

        <div id="download" className="flex items-center gap-3">
          <a href="https://apps.apple.com/us/app/chadwallet/id6757367474" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-chad-card border border-chad-border hover:border-chad-yellow/40 transition-all">
            <AppleIcon />
            <span className="text-sm font-semibold text-chad-text">App Store</span>
          </a>
          <a href="https://play.google.com/store/apps/details?id=xyz.chadwallet.www" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-chad-card border border-chad-border hover:border-chad-yellow/40 transition-all">
            <GooglePlayIcon />
            <span className="text-sm font-semibold text-chad-text">Google Play</span>
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 flex items-center gap-12"
      >
        {STATS.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-2xl md:text-3xl font-display font-bold text-chad-yellow">{s.value}</div>
            <div className="text-xs text-chad-sub mt-1 tracking-wider uppercase">{s.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full"
      >
        {FEATURES.map((f, i) => (
          <div key={i} className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-chad-card border border-chad-border card-hover text-center">
            <div className="w-10 h-10 rounded-xl bg-chad-yellow/10 flex items-center justify-center">
              <f.icon className="w-5 h-5 text-chad-yellow" />
            </div>
            <div>
              <div className="text-sm font-semibold text-chad-text">{f.label}</div>
              <div className="text-xs text-chad-sub mt-1 leading-relaxed">{f.desc}</div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
