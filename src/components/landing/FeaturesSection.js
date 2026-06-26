'use client';

import { motion } from 'framer-motion';
import { Users, TrendingUp, Bell, Zap, Shield, Smartphone } from 'lucide-react';

const FEATURES = [
  { icon: TrendingUp,  tag: 'SOCIAL TRADING', title: 'See what top traders are buying',   desc: 'Follow the best wallets on Solana. Real-time alerts when whale traders make moves.',      color: 'text-chad-yellow', bg: 'bg-chad-yellow/10' },
  { icon: Zap,         tag: 'INSTANT TRADES',  title: 'Buy trending tokens in seconds',    desc: 'One-tap trading powered by Jupiter. Best routes, lowest slippage, fastest execution.',   color: 'text-blue-400',    bg: 'bg-blue-400/10' },
  { icon: Bell,        tag: 'ALERTS',           title: 'Real-time notifications',           desc: 'Set price alerts, wallet trackers, and launch notifications. Be first, not last.',       color: 'text-purple-400',  bg: 'bg-purple-400/10' },
  { icon: Shield,      tag: 'SELF-CUSTODY',     title: 'You own your crypto',              desc: 'Non-custodial wallet with secure deposits and instant withdrawals.',                      color: 'text-chad-green',  bg: 'bg-chad-green/10' },
  { icon: Users,       tag: 'LEADERBOARD',      title: 'Become a legend',                  desc: 'Compete with the best traders. Top the leaderboard. Earn your rep.',                    color: 'text-orange-400',  bg: 'bg-orange-400/10' },
  { icon: Smartphone,  tag: 'MULTIPLATFORM',    title: 'Trade from anywhere',              desc: 'Start on your phone, close on desktop. iOS, Android, and web.',                         color: 'text-pink-400',    bg: 'bg-pink-400/10' },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold tracking-widest text-chad-yellow uppercase mb-4">Why ChadWallet</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-chad-text leading-tight">
            Built for traders
            <br />
            <span className="text-chad-sub font-normal text-3xl md:text-4xl">who want to win.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-chad-card border border-chad-border card-hover"
            >
              <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <p className={`text-[10px] font-bold tracking-widest ${f.color} uppercase mb-2`}>{f.tag}</p>
              <h3 className="font-display font-bold text-lg text-chad-text mb-2">{f.title}</h3>
              <p className="text-sm text-chad-sub leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
