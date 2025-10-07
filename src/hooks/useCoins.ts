// src/hooks/useCoins.ts
import { useEffect, useState } from "react";
import db, { Coin } from "@/lib/db";
import { fetchAndStore, getLastFetch } from "@/lib/sync";

export default function useCoins(perPage = 50) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isUpdating, setIsUpdating] = useState(false);

  const DAYS_INTERVAL = 2; // هر چند روز یکبار بروزرسانی شود

  const loadPage = async (pageNumber: number) => {
    const offset = (pageNumber - 1) * perPage;
    const nextPageCoins = await db.coins
      .orderBy("rank")
      .offset(offset)
      .limit(perPage)
      .toArray();
    setCoins(nextPageCoins);
    setPage(pageNumber);
  };

  useEffect(() => {
    (async () => {
      const count = await db.coins.count();
      setTotal(count);

      // مرحله ۱: لود داده از IndexedDB
      if (count > 0) {
        await loadPage(1);
      } else {
        // اگر DB خالی بود برای اولین بار fetch کن
        const data = await fetchAndStore(1, 500);
        setTotal(data.length);
        setCoins(data.slice(0, perPage));
      }

      // مرحله ۲: بررسی تاریخ آخرین fetch برای بروزرسانی
      const lastFetch = await getLastFetch();
      const now = Date.now();
      const diffDays = lastFetch
        ? (now - lastFetch) / (1000 * 60 * 60 * 24)
        : Infinity;

      if (diffDays >= DAYS_INTERVAL) {
        setIsUpdating(true);
        const newData = await fetchAndStore(1, 500);
        setTotal(newData.length);
        await loadPage(page);
        setIsUpdating(false);
      }
    })();
  }, []);

  const totalPages = Math.ceil(total / perPage);

  return {
    coins,
    page,
    total,
    totalPages,
    isUpdating,
    loadPage,
  };
}
