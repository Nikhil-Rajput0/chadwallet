"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { TokenBanner } from "@/components/landing/TokenBanner";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DownloadSection } from "@/components/landing/DownloadSection";
import { useAppStore } from "@/lib/store";

export default function HomePage() {
  const { isTradePageOpen, selectedToken } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (isTradePageOpen && selectedToken) {
      router.push(`/trade?token=${selectedToken.address}`);
    }
  }, [isTradePageOpen, selectedToken, router]);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Top ticker - fixed below navbar */}
      <div className="fixed top-[72px] left-0 right-0 z-40">
        <TokenBanner direction="left" />
      </div>

      {/* Push content below fixed bars */}
      <div className="pt-[108px]">
        <HeroSection />
        <FeaturesSection />
        <DownloadSection />

        <footer className="border-t border-chad-border py-20 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-chad-yellow flex items-center justify-center">
                <span className="text-chad-black font-bold text-xs">C</span>
              </div>
              <span className="font-display font-bold text-sm">
                Chad<span className="text-chad-yellow">Wallet</span>
              </span>
            </div>
            <div className="flex items-center gap-6 text-xs text-chad-sub">
              <a
                href="https://chadwallet.xyz/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-chad-text transition-colors"
              >
                Privacy
              </a>
              <a href="#" className="hover:text-chad-text transition-colors">
                Terms
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-chad-text transition-colors"
              >
                Twitter
              </a>
            </div>
            <p className="text-xs text-chad-sub">© 2026 Chad Wallet L.L.C.</p>
          </div>
        </footer>
      </div>

      {/* Bottom ticker */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <TokenBanner direction="right" />
      </div>
    </main>
  );
}
