import { describe, it, expect } from "vitest";
import { shortenAddress, formatBalance, isValidAddress } from "./format";

describe("shortenAddress", () => {
  it("shortens a full Ethereum address", () => {
    const addr = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
    expect(shortenAddress(addr)).toBe("0xA0b8...eB48");
  });

  it("returns short strings unchanged", () => {
    expect(shortenAddress("0x1234")).toBe("0x1234");
  });

  it("supports custom char count", () => {
    const addr = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
    expect(shortenAddress(addr, 6)).toBe("0xA0b869...06eB48");
  });
});

describe("formatBalance", () => {
  it("formats zero balance", () => {
    expect(formatBalance(0n, 18)).toBe("0");
  });

  it("formats whole number balance", () => {
    expect(formatBalance(1000000000000000000n, 18)).toBe("1");
  });

  it("formats balance with decimals", () => {
    expect(formatBalance(1500000000000000000n, 18)).toBe("1.5");
  });

  it("formats USDC-like balance (6 decimals)", () => {
    expect(formatBalance(1234560000n, 6)).toBe("1234.56");
  });

  it("trims trailing zeros", () => {
    expect(formatBalance(1100000n, 6)).toBe("1.1");
  });
});

describe("isValidAddress", () => {
  it("accepts valid addresses", () => {
    expect(isValidAddress("0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")).toBe(
      true
    );
  });

  it("rejects short strings", () => {
    expect(isValidAddress("0x1234")).toBe(false);
  });

  it("rejects missing 0x prefix", () => {
    expect(isValidAddress("A0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")).toBe(
      false
    );
  });

  it("rejects non-hex characters", () => {
    expect(isValidAddress("0xGGGG6991c6218b36c1d19D4a2e9Eb0cE3606eB48")).toBe(
      false
    );
  });
});
