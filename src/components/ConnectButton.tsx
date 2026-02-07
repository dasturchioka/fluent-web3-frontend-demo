import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useState, useEffect } from "react";
import { Button } from "./Button";
import { getWalletErrorMessage } from "../lib/errors";

export function ConnectButton() {
  const { isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isConnected) setError(null);
  }, [isConnected]);

  const handleConnect = () => {
    setError(null);
    const connector = connectors[0];
    if (!connector) {
      setError("No wallet detected. Please install MetaMask or another browser wallet.");
      return;
    }
    connect(
      { connector },
      {
        onError: (err) => setError(getWalletErrorMessage(err)),
      }
    );
  };

  if (isConnected) {
    return (
      <Button variant="secondary" onClick={() => disconnect()}>
        Disconnect
      </Button>
    );
  }

  return (
    <div className="space-y-2">
      <Button onClick={handleConnect} loading={isPending}>
        {isPending ? "Connecting..." : "Connect Wallet"}
      </Button>
      {error && (
        <p className="text-xs text-red-400 max-w-xs">{error}</p>
      )}
    </div>
  );
}
