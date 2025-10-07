"use client";
import React, { useState } from "react";
import useCoins from "@/hooks/useCoins";
import CoinRow from "./CoinRow";
import Skeleton from "./Skeleton";
import ShowMoreButton from "./ShowMoreButton";

export default function CoinList() {
  const { coins, total, loadMore } = useCoins(10);
  const [loading, setLoading] = useState(false);

  const handleLoadMore = async () => {
    setLoading(true);
    await loadMore(50);
    setLoading(false);
  };

  if (!coins.length) return <Skeleton count={10} />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <div className="bg-white shadow-sm rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-4 sm:grid-cols-6 bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-700">
          <div>#</div>
          <div className="col-span-2 sm:col-span-3">Name</div>
          <div>Price</div>
          <div className="hidden sm:block">Market Cap</div>
        </div>

        {/* Coin Rows */}
        <div>
          {coins.map((coin) => (
            <CoinRow key={coin.id} coin={coin} />
          ))}
        </div>
      </div>

      {/* Show More Button */}
      <ShowMoreButton
        onClick={handleLoadMore}
        disabled={coins.length >= total || loading}
      />
    </div>
  );
}
