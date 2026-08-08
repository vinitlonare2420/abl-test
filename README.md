# AgriPulse — Frontend Prototype

AI-powered agricultural market intelligence dashboard (hackathon frontend, mock data only).

## Stack
React 18 + TypeScript + Vite + Tailwind CSS + Recharts + lucide-react.

## Getting started
```bash
npm install
npm run dev
```
Then open the printed local URL (usually http://localhost:5173).

To build for production:
```bash
npm run build
npm run preview
```

## Structure
- `src/data/` — mock data generators (`mockMarkets`, `mockPrices`, `mockForecast`, `mockInsights`). All UI reads through typed functions here (e.g. `getCurrentPrice`, `generateForecast`, `getMarketComparison`) — swap these implementations for real API calls later without touching components.
- `src/types/` — shared TypeScript interfaces (`Crop`, `Market`, `PriceRecord`, `ForecastPoint`, `MarketSignal`, `MarketComparisonRow`, `ScenarioResult`, `Insight`, etc).
- `src/components/layout/` — Sidebar, Header, mobile nav drawer + bottom tab bar, market ticker strip.
- `src/components/dashboard/` — MarketSelector, ForecastHero, PriceChart, MarketSignalCard, AIInsights, MarketComparison, WhatIfSimulator.
- `src/components/common/` — Card, Badge, Button, Select, EmptyState, LoadingState, ErrorState, DemoModeBadge.
- `src/pages/` — Dashboard, Forecast, MarketPrices, MarketComparisonPage, SimulatorPage, Insights, Settings.

## Notes
- All data is generated deterministically from seeded mock functions — no backend, auth, or real APIs are used, per the brief.
- The "DEMO MODE" badge in the header explains the simulated-data disclaimer.
- Crop/market selection lives in `App.tsx` and is passed down to pages, so switching crop or market updates every screen consistently.
