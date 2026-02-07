import { useAccount } from "wagmi";
import { ConnectButton } from "./components/ConnectButton";
import { AccountSummary } from "./components/AccountSummary";
import { TokenBalance } from "./components/TokenBalance";

export default function App() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-lg space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Web3 Explorer
          </h1>
          <p className="text-sm text-slate-400">
            Connect your wallet to view balances and token data
          </p>
        </header>

        {/* Connect / Disconnect */}
        <div className="flex justify-center">
          <ConnectButton />
        </div>

        {/* Connected content */}
        {isConnected && (
          <div className="space-y-4">
            <AccountSummary />
            <TokenBalance />
          </div>
        )}

        {/* Disconnected prompt */}
        {!isConnected && (
          <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center">
            <p className="text-slate-500 text-sm">
              Connect a browser wallet (e.g. MetaMask) to get started.
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="pt-4 text-center text-xs text-slate-600">
          Built with React + wagmi + viem
        </footer>
      </div>
    </div>
  );
}
