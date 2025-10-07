import { useEffect, useState } from "react";
import db from "@/lib/db";
import { fetchAndStore } from "@/lib/sync";

export default function useCoins(initial = 10) {
  const [coins, setCoins] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const count = await db.coins.count();
      setTotal(count);
      if (count > 0) {
        const top = await db.coins.orderBy("rank").limit(initial).toArray();
        if (mounted) setCoins(top);
      } else {
        // dev: optionally seed — but per spec initial UI should read from IndexedDB.
        // provide a seed button in UI instead of auto-fetching in prod.
      }
      // (بعداً: چک کردن lastFetch برای آپدیت دوره‌ای)
    })();
    return () => {
      mounted = false;
    };
  }, []);

  async function loadMore(batch = 50) {
    const next = await db.coins
      .orderBy("rank")
      .offset(coins.length)
      .limit(batch)
      .toArray();
    setCoins((prev) => [...prev, ...next]);
  }

  return { coins, loadMore, total };
}
