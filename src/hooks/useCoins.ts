// src/hooks/useCoins.ts
import { useEffect, useState } from "react";
import db, { Coin } from "@/lib/db";
import { fetchAndStore, getLastFetch } from "@/lib/sync";
import { useCoinStore } from "@/store/coinStore";

export default function useCoins(perPageArg?: number) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [total, setTotal] = useState(0);
  const { page, perPage, setPage, isUpdating, setIsUpdating } = useCoinStore();
  const effectivePerPage = perPageArg ?? perPage;

  const DAYS_INTERVAL = 2; // هر چند روز یکبار بروزرسانی شود

  const loadPage = async (pageNumber: number) => {
    const offset = (pageNumber - 1) * effectivePerPage;
    const nextPageCoins = await db.coins
      .orderBy("rank")
      .offset(offset)
      .limit(effectivePerPage)
      .toArray();
    setCoins(nextPageCoins);
    setPage(pageNumber);
  };

  const loadMore = async () => {
    const nextPage = page + 1;
    const totalPages = Math.ceil(total / effectivePerPage);
    if (nextPage > totalPages) return;
    const limit = nextPage * effectivePerPage;
    const aggregated = await db.coins.orderBy("rank").limit(limit).toArray();
    setCoins(aggregated);
    setPage(nextPage);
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
        setCoins(data.slice(0, effectivePerPage));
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
        // keep current visible range after update
        const limit = page * effectivePerPage;
        const refreshed = await db.coins.orderBy("rank").limit(limit).toArray();
        setCoins(refreshed);
        setIsUpdating(false);
      }
    })();
  }, []);

  const totalPages = Math.ceil(total / effectivePerPage);

  return {
    coins,
    page,
    total,
    totalPages,
    isUpdating,
    loadPage,
    loadMore,
  };
}
