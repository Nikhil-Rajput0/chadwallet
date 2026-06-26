'use client';

import { motion } from 'framer-motion';
import { usePrivy } from '@privy-io/react-auth';
import { ArrowRight } from 'lucide-react';

export function DownloadSection() {
  const { login, authenticated } = usePrivy();

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden border border-chad-yellow/20 bg-chad-card p-10 md:p-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-chad-yellow/5 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-chad-yellow/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <p className="text-xs font-bold tracking-widest text-chad-yellow uppercase mb-4">Join 50,000+ Traders</p>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-chad-text leading-tight mb-6">
              Start trading<br />
              <span className="text-gradient">like a Chad.</span>
            </h2>
            <p className="text-chad-sub text-lg mb-10 max-w-lg mx-auto">
              Download the app or trade on web — catch the next 10x launch before everyone else.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {!authenticated && (
                <button
                  onClick={login}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-chad-yellow text-chad-black font-bold text-base hover:bg-yellow-400 transition-all glow-yellow"
                >
                  Trade on Web <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <a
                href="https://apps.apple.com/us/app/chadwallet/id6757367474"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-chad-black border border-chad-border hover:border-chad-yellow/40 transition-all"
              >
                <svg className="w-6 h-6 text-chad-text" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] text-chad-sub">Download on the</div>
                  <div className="text-sm font-semibold text-chad-text">App Store</div>
                </div>
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=xyz.chadwallet.www"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-chad-black border border-chad-border hover:border-chad-yellow/40 transition-all"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M3.18 23.76A2 2 0 0 1 2 22V2a2 2 0 0 1 1.18-1.82L14 12 3.18 23.76z" fill="#4285F4" />
                  <path d="M17.52 8.35 5.3.53 14 12l3.52-3.65z" fill="#34A853" />
                  <path d="M17.52 15.65 14 12 5.3 23.47l12.22-7.82z" fill="#FBBC05" />
                  <path d="M21.3 10.15c.45.26.7.72.7 1.85s-.25 1.59-.7 1.85L17.52 15.65 14 12l3.52-3.65 3.78 1.8z" fill="#EA4335" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] text-chad-sub">Get it on</div>
                  <div className="text-sm font-semibold text-chad-text">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
