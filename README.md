# ChadWallet Web App (JavaScript)

The #1 meme coin trading platform on Solana. Pure JavaScript — no TypeScript, no .jsx, only .js files with ES module imports/exports.

---

## Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Auth / Wallet**: Privy (Apple, Google, email + embedded Solana wallet)
- **Price Data**: BirdEye API
- **Swaps**: Jupiter Aggregator v6
- **RPC**: Alchemy Solana Mainnet
- **Charts**: lightweight-charts
- **State**: Zustand
- **Deployment**: Vercel

---

## Quick Start

### 1. Install
```bash
npm install
```

### 2. Set up env vars
```bash
cp .env.local.example .env.local
# fill in the values below
```

### 3. Run
```bash
npm run dev
# open http://localhost:3000
```

---

## API Keys (all free tier)

### Privy — https://dashboard.privy.io
1. New App → Web
2. Settings → Basics → copy **App ID**
3. Settings → API Keys → copy **App Secret**
4. Login Methods → enable **Google** + **Apple**
5. Embedded Wallets → enable **Solana**

### BirdEye — https://birdeye.so/developer
1. Sign up → Create API key (1000 req/day free)

### Alchemy — https://alchemy.com
1. New App → **Solana** → **Mainnet**
2. Copy the RPC URL

### .env.local
```
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
PRIVY_APP_SECRET=your_privy_app_secret
BIRDEYE_API_KEY=your_birdeye_key
NEXT_PUBLIC_BIRDEYE_API_KEY=your_birdeye_key
NEXT_PUBLIC_ALCHEMY_RPC_URL=https://solana-mainnet.g.alchemy.com/v2/your_key
ALCHEMY_API_KEY=your_alchemy_key
```

---

## Deploy to Vercel

```bash
# Option A: push to GitHub → vercel.com/new → import repo → add env vars → Deploy

# Option B: CLI
npm i -g vercel
vercel login
vercel --prod
```

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── tokens/
│   │   │   ├── trending/route.js   ← BirdEye trending list
│   │   │   ├── overview/route.js   ← BirdEye token overview
│   │   │   └── ohlcv/route.js      ← BirdEye OHLCV candles
│   │   └── trade/route.js          ← BirdEye trades + holders
│   ├── trade/page.js               ← Trading page (3-column)
│   ├── layout.js                   ← Root layout + Privy provider
│   ├── page.js                     ← Landing page
│   └── globals.css
├── components/
│   ├── landing/
│   │   ├── Navbar.js
│   │   ├── TokenBanner.js          ← Rotating live ticker
│   │   ├── HeroSection.js
│   │   ├── FeaturesSection.js
│   │   └── DownloadSection.js
│   └── trading/
│       ├── TrendingSidebar.js      ← Left column
│       ├── PriceChart.js           ← Candlestick chart
│       ├── TokenInfo.js            ← Token stats header
│       ├── TradesHolders.js        ← Live trades + holders tabs
│       ├── TradePanel.js           ← Buy/sell with Jupiter
│       └── PositionPanel.js        ← User wallet balances
└── lib/
    ├── birdeye.js                  ← BirdEye API client
    ├── jupiter.js                  ← Jupiter swap client
    ├── store.js                    ← Zustand global state
    └── utils.js                    ← Formatters + helpers
```

---

## Notes
- Works without API keys — falls back to mock data automatically
- Clicking any token in the banners opens the trading page
- Trading page URL is bookmarkable: `/trade?token=<mint_address>`
- Real swap execution needs a funded Privy embedded wallet
