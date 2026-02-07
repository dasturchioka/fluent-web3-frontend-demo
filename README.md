# Web3 Explorer

A polished Web3 frontend demo showcasing wallet connectivity, on-chain data reading, and modern UI patterns.

## Stack

- **React 19** + **TypeScript** + **Vite**
- **TailwindCSS v4** (Vite plugin)
- **wagmi v3** + **viem v2** for Ethereum interaction
- **Injected wallet only** (MetaMask / browser wallets) — no WalletConnect, no API keys

## Features

- Wallet connect / disconnect with clear loading, error, and connected states
- Account summary: shortened address (copy-to-clipboard), chain info, native ETH balance
- ERC-20 token balance reader with inline address validation (prefilled with USDC)
- "Last updated" timestamps and manual refresh for all on-chain data
- Responsive mobile-first design with subtle animations
- Friendly error messages for RPC, contract, and wallet errors

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in a browser with a wallet extension (e.g. MetaMask).

## Environment Variables

Copy the example file and customize if needed:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|---|---|---|
| `VITE_RPC_URL` | `https://cloudflare-eth.com` | Ethereum JSON-RPC endpoint |

## Build

```bash
npm run build
npm run preview
```

## Tests

### Unit tests (Vitest)

```bash
npm test
```

### E2E smoke tests (Playwright)

```bash
npm run build
npm run test:e2e
```

Requires Chromium installed via `npx playwright install chromium`.

## Project Structure

```
src/
  config/      — wagmi config, ABI, token defaults
  components/  — UI primitives (Button, Card, Input, Skeleton) + features
  hooks/       — reusable React hooks
  lib/         — utility functions (formatting, error messages)
  test/        — test setup
e2e/           — Playwright smoke tests
```
