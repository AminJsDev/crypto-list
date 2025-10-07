// src/lib/sync.ts
import axios from "axios";
import db, { Coin } from "./db";

export async function fetchAndStore(start = 1, limit = 500): Promise<Coin[]> {
  const resp = await axios.get(`/api/coin-listing?start=${start}&limit=${limit}`);
  const list = resp.data?.data?.cryptoCurrencyList || resp.data?.data || [];

  const mapped: Coin[] = list.map((c: any) => ({
    id: c.id,
    rank: c.cmcRank || c.rank,
    name: c.name,
    symbol: c.symbol,
    priceUsd: c.quotes?.[0]?.price,
    marketCap: c.quotes?.[0]?.marketCap,
    lastUpdated: Date.now(),
    raw: c,
  }));

  await db.transaction("rw", db.coins, db.meta, async () => {
    await db.coins.clear(); // حذف داده‌های قبلی
    await db.coins.bulkPut(mapped);
    await db.meta.put({ key: "lastFetch", value: Date.now() });
  });

  return mapped;
}

// زمان آخرین به‌روزرسانی را برمی‌گرداند
export async function getLastFetch(): Promise<number | null> {
  const meta = await db.meta.get("lastFetch");
  return meta ? meta.value : null;
}
