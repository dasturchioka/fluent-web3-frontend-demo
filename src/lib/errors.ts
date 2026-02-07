export function getWalletErrorMessage(error: Error): string {
  const msg = error.message.toLowerCase();

  if (msg.includes("user rejected") || msg.includes("user denied")) {
    return "Connection was rejected. Please try again.";
  }
  if (msg.includes("already pending")) {
    return "A connection request is already pending. Check your wallet.";
  }
  if (
    msg.includes("no provider") ||
    msg.includes("connector not found") ||
    msg.includes("provider not found")
  ) {
    return "No wallet detected. Please install MetaMask or another browser wallet.";
  }
  return "Failed to connect wallet. Please try again.";
}

export function getRpcErrorMessage(error: Error): string {
  const msg = error.message.toLowerCase();

  if (msg.includes("execution reverted")) {
    return "Contract call reverted. The address may not be a valid token contract.";
  }
  if (msg.includes("network") || msg.includes("fetch")) {
    return "Network error. Check your internet connection and RPC endpoint.";
  }
  if (msg.includes("rate limit") || msg.includes("429")) {
    return "RPC rate limit reached. Please wait a moment and try again.";
  }
  return "An RPC error occurred. Please try again.";
}
