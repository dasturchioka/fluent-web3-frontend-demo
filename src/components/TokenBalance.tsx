import { useState, useEffect, useCallback } from "react";
import { useAccount, useReadContracts } from "wagmi";
import type { Address } from "viem";
import { Card } from "./Card";
import { Input } from "./Input";
import { Button } from "./Button";
import { Skeleton } from "./Skeleton";
import { erc20Abi } from "../config/abi";
import { DEFAULT_TOKEN_ADDRESS } from "../config/tokens";
import { isValidAddress, formatBalance, formatTimestamp } from "../lib/format";
import { getRpcErrorMessage } from "../lib/errors";

export function TokenBalance() {
  const { address: userAddress, isConnected } = useAccount();
  const [tokenInput, setTokenInput] = useState<string>(DEFAULT_TOKEN_ADDRESS);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [tokenAddress, setTokenAddress] = useState<Address>(DEFAULT_TOKEN_ADDRESS);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  // Validate input on change
  useEffect(() => {
    if (!tokenInput) {
      setValidationError(null);
      return;
    }
    if (!isValidAddress(tokenInput)) {
      setValidationError("Enter a valid Ethereum address (0x...)");
    } else {
      setValidationError(null);
      setTokenAddress(tokenInput as Address);
    }
  }, [tokenInput]);

  const contractBase = { address: tokenAddress, abi: erc20Abi } as const;

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useReadContracts({
    contracts: [
      { ...contractBase, functionName: "symbol" },
      { ...contractBase, functionName: "decimals" },
      {
        ...contractBase,
        functionName: "balanceOf",
        args: [userAddress!],
      },
    ],
    query: {
      enabled: isConnected && !!userAddress && isValidAddress(tokenInput),
    },
  });

  const symbol = data?.[0]?.result as string | undefined;
  const decimals = data?.[1]?.result as number | undefined;
  const rawBalance = data?.[2]?.result as bigint | undefined;

  const hasContractError =
    data?.some((r) => r.status === "failure") ?? false;

  // Track last-updated on successful fetch
  useEffect(() => {
    if (symbol !== undefined && decimals !== undefined && rawBalance !== undefined && !hasContractError) {
      setLastUpdated(new Date());
      setRefreshError(null);
    }
  }, [symbol, decimals, rawBalance, hasContractError]);

  const handleRefresh = useCallback(async () => {
    setRefreshError(null);
    try {
      const result = await refetch();
      if (result.error) {
        setRefreshError(getRpcErrorMessage(result.error));
      } else if (result.data?.some((r) => r.status === "failure")) {
        setRefreshError(
          "Contract call failed. Check that this is a valid ERC-20 token."
        );
      }
    } catch (err) {
      setRefreshError(
        err instanceof Error ? getRpcErrorMessage(err) : "Refresh failed."
      );
    }
  }, [refetch]);

  return (
    <Card title="ERC-20 Token Balance">
      <div className="space-y-4">
        <Input
          label="Token contract address"
          value={tokenInput}
          onChange={(e) => setTokenInput(e.target.value)}
          placeholder="0x..."
          error={validationError ?? undefined}
          spellCheck={false}
          autoComplete="off"
        />

        {!isConnected ? (
          <p className="text-sm text-slate-500">
            Connect your wallet to view token balance.
          </p>
        ) : validationError ? null : isLoading && !data ? (
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-5 w-48" />
          </div>
        ) : isError && !data ? (
          <p className="text-sm text-red-400">
            {error ? getRpcErrorMessage(error) : "Failed to load token data."}
          </p>
        ) : hasContractError && !symbol ? (
          <p className="text-sm text-red-400">
            Could not read token data. Make sure this is a valid ERC-20 contract
            on the connected network.
          </p>
        ) : symbol && decimals !== undefined && rawBalance !== undefined ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Token</span>
              <span className="text-sm text-slate-200">{symbol}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Decimals</span>
              <span className="text-sm text-slate-200">{decimals}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Your balance</span>
              <span className="text-sm font-medium text-slate-100">
                {formatBalance(rawBalance, decimals)} {symbol}
              </span>
            </div>
          </div>
        ) : null}

        {/* Refresh + Last updated */}
        {isConnected && !validationError && (
          <div className="flex items-center justify-between border-t border-slate-800 pt-3">
            <div className="text-xs text-slate-500">
              {lastUpdated && (
                <>Last updated: {formatTimestamp(lastUpdated)}</>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              loading={isFetching}
              disabled={!isValidAddress(tokenInput)}
            >
              Refresh
            </Button>
          </div>
        )}

        {refreshError && (
          <p className="text-xs text-red-400">{refreshError}</p>
        )}
      </div>
    </Card>
  );
}
