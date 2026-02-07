import { useAccount, useBalance } from "wagmi";
import { useEffect, useState, useCallback } from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { Skeleton } from "./Skeleton";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { shortenAddress, formatBalance, formatTimestamp } from "../lib/format";
import { getRpcErrorMessage } from "../lib/errors";

export function AccountSummary() {
  const { address, chain } = useAccount();
  const {
    data: balance,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useBalance({ address });

  const { copy, copied } = useCopyToClipboard();
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  // Update timestamp when balance data changes successfully
  useEffect(() => {
    if (balance !== undefined && !isError) {
      setLastUpdated(new Date());
      setRefreshError(null);
    }
  }, [balance, isError]);

  const handleRefresh = useCallback(async () => {
    setRefreshError(null);
    try {
      const result = await refetch();
      if (result.error) {
        setRefreshError(getRpcErrorMessage(result.error));
      }
    } catch (err) {
      setRefreshError(
        err instanceof Error ? getRpcErrorMessage(err) : "Refresh failed."
      );
    }
  }, [refetch]);

  if (!address) return null;

  return (
    <Card title="Account">
      <div className="space-y-3">
        {/* Address */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Address</span>
          <button
            onClick={() => copy(address)}
            className="group flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-mono text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
            title="Copy address"
          >
            {shortenAddress(address)}
            <svg
              className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-slate-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {copied ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Chain */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Network</span>
          <span className="text-sm text-slate-200">
            {chain?.name ?? "Unknown"}{" "}
            <span className="text-slate-500">(#{chain?.id})</span>
          </span>
        </div>

        {/* Balance */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Balance</span>
          <div className="text-right">
            {isLoading && !balance ? (
              <Skeleton className="h-5 w-24" />
            ) : isError && !balance ? (
              <span className="text-sm text-red-400">
                {error ? getRpcErrorMessage(error) : "Failed to load"}
              </span>
            ) : balance ? (
              <span className="text-sm font-medium text-slate-100">
                {formatBalance(balance.value, balance.decimals)} {balance.symbol}
              </span>
            ) : null}
          </div>
        </div>

        {/* Refresh + Last updated */}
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
          >
            Refresh
          </Button>
        </div>

        {refreshError && (
          <p className="text-xs text-red-400">{refreshError}</p>
        )}
      </div>
    </Card>
  );
}
