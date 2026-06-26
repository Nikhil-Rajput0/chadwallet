"use client";

import { Inter, Syne, JetBrains_Mono } from "next/font/google";
import { PrivyProvider } from "@privy-io/react-auth";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export default function RootLayout({ children }) {
  const privyAppId =
    process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "clxxx-placeholder";

  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrains.variable}`}
    >
      <body className="bg-chad-black text-chad-text font-body antialiased">
        <PrivyProvider
          appId={privyAppId}
          config={{
            appearance: {
              theme: "dark",
              accentColor: "#F5C542",
              logo: "/logo.png",
            },
            loginMethods: ["google", "email", "wallet"],
            embeddedWallets: {
              createOnLogin: "users-without-wallets",
              noPromptOnSignature: false,
            },

            solanaClusters: [
              {
                name: "mainnet-beta",
                rpcUrl:
                  process.env.NEXT_PUBLIC_ALCHEMY_RPC_URL ??
                  "https://api.mainnet-beta.solana.com",
              },
            ],
          }}
        >
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#12151C",
                color: "#E2E8F0",
                border: "1px solid #1E2330",
                borderRadius: "12px",
              },
            }}
          />
        </PrivyProvider>
      </body>
    </html>
  );
}
