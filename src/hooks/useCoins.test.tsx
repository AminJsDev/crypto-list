import { renderHook, waitFor } from "@testing-library/react";
import { vi, test, expect } from "vitest";
import useCoins from "./useCoins";

// Mock DB so we don't require IndexedDB/Dexie in tests
vi.mock("@/lib/db", () => {
  return {
    __esModule: true,
    default: {
      coins: {
        count: vi.fn().mockResolvedValue(0), // force fetch path on first load
      },
      meta: {},
      transaction: vi.fn(async (_mode: any, _c: any, _m: any, fn: any) => fn()),
    },
  };
});

// Mock network sync to return deterministic data quickly
vi.mock("@/lib/sync", () => {
  const makeCoins = (n: number) =>
    Array.from({ length: n }).map((_, i) => ({
      id: i + 1,
      rank: i + 1,
      name: `Coin ${i + 1}`,
      symbol: `C${i + 1}`,
      priceUsd: 100 + i,
      marketCap: 1000000 + i,
      lastUpdated: Date.now(),
      raw: {},
    }));

  return {
    __esModule: true,
    fetchAndStore: vi.fn(async () => makeCoins(20)),
    getLastFetch: vi.fn(async () => Date.now()), // recent fetch -> no background update
  };
});

test("loads coins via fetch when DB is empty", async () => {
  const { result } = renderHook(() => useCoins(10));

  await waitFor(() => {
    expect(result.current.coins.length).toBeGreaterThan(0);
  });
});
