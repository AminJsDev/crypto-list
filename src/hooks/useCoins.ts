// src/hooks/useCoins.ts
import { useEffect, useState } from "react";
import db, { Coin } from "@/lib/db";
import { fetchAndStore } from "@/lib/sync";

export default function useCoins(perPage = 50) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  // 🔹 بارگذاری داده‌ها از IndexedDB برای یک صفحه خاص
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

      if (count > 0) {
        await loadPage(1);
      } else {
        // فقط برای تست اولیه
        const data = await fetchAndStore(1, 500);
        setTotal(data.length);
        setCoins(data.slice(0, perPage));
      }
    })();
  }, []);

  const totalPages = Math.ceil(total / perPage);

  return {
    coins,
    page,
    total,
    totalPages,
    loadPage,
  };
}
