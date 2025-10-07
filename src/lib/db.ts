// src/lib/db.ts
import Dexie, { Table } from "dexie";

// نوع داده Coin
export interface Coin {
  id: number;
  rank: number;
  name: string;
  symbol: string;
  priceUsd?: number;
  marketCap?: number;
  lastUpdated: number;
  raw?: any;
}

// نوع meta برای نگهداری اطلاعات عمومی (مثلاً lastFetch)
export interface Meta {
  key: string;
  value: any;
}

class CryptoDB extends Dexie {
  coins!: Table<Coin>;
  meta!: Table<Meta>;

  constructor() {
    super("CryptoDB");
    this.version(1).stores({
      coins: "id, rank, symbol, lastUpdated",
      meta: "&key",
    });
  }
}

// خروجی اصلی دیتابیس
const db = new CryptoDB();
export default db;
