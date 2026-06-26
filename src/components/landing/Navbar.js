"use client";

import { useState } from "react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";
import { Wallet, LogOut, ChevronDown } from "lucide-react";
import { shortenAddress } from "@/lib/utils";
import Image from "next/image";

export function Navbar() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const [menuOpen, setMenuOpen] = useState(false);

  const walletAddress =
    user?.wallet?.address ??
    user?.linkedAccounts?.find((a) => a.type === "wallet")?.address;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-chad-black/80 backdrop-blur-xl border-b border-chad-border/40">
      <Link href="/" className="flex items-center gap-2.5">
        <Image src="/logo.png" alt="logo" width={40} height={40} />
        <span className="font-display font-bold text-lg tracking-tight text-chad-text">
          Chad<span className="text-chad-yellow">Wallet</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link
          href="/"
          className="text-sm text-chad-sub hover:text-chad-text transition-colors"
        >
          Home
        </Link>
        <Link
          href="/trade"
          className="text-sm text-chad-sub hover:text-chad-text transition-colors"
        >
          Trade
        </Link>
        <a
          href="#features"
          className="text-sm text-chad-sub hover:text-chad-text transition-colors"
        >
          Features
        </a>
        <a
          href="#download"
          className="text-sm text-chad-sub hover:text-chad-text transition-colors"
        >
          Download
        </a>
      </div>

      <div className="flex items-center gap-3">
        {!ready ? (
          <div className="w-32 h-9 rounded-xl bg-chad-card animate-pulse" />
        ) : authenticated ? (
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-chad-card border border-chad-border hover:border-chad-yellow/40 transition-all"
            >
              <div className="w-6 h-6 rounded-full bg-chad-yellow/20 flex items-center justify-center">
                <Wallet className="w-3.5 h-3.5 text-chad-yellow" />
              </div>
              <span className="text-sm font-mono text-chad-text">
                {walletAddress
                  ? shortenAddress(walletAddress)
                  : (user?.email?.address?.split("@")[0] ?? "Connected")}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-chad-sub transition-transform ${menuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 bg-chad-card border border-chad-border rounded-xl p-1 min-w-[160px] shadow-xl">
                {walletAddress && (
                  <div className="px-3 py-2 text-xs text-chad-sub font-mono border-b border-chad-border mb-1">
                    {shortenAddress(walletAddress, 6)}
                  </div>
                )}
                <Link
                  href="/trade"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-chad-muted/40 text-sm text-chad-text transition-colors"
                >
                  Trade
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-chad-muted/40 text-sm text-chad-red transition-colors w-full"
                >
                  <LogOut className="w-4 h-4" />
                  Disconnect
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={login}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-chad-yellow text-chad-black font-semibold text-sm hover:bg-yellow-400 transition-colors glow-yellow"
          >
            <Wallet className="w-4 h-4" />
            Connect
          </button>
        )}
      </div>
    </nav>
  );
}
