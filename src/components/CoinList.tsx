"use client";
import React, { useState } from "react";
import useCoins from "@/hooks/useCoins";
import CoinRow from "./CoinRow";
import Skeleton from "./Skeleton";
import Pagination from "./Pagination";

export default function CoinList() {
  const { coins, page, totalPages, loadPage, isUpdating } = useCoins(50);
  const [loading, setLoading] = useState(false);

  const handlePageChange = async (newPage: number) => {
    setLoading(true);
    await loadPage(newPage);
    setLoading(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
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

      {/* Pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {loading && (
        <p className="text-center text-sm text-gray-500">Loading...</p>
      )}
      {isUpdating && (
        <p className="text-center text-sm text-blue-600 mt-2">
          🔄 Updating data in background...
        </p>
      )}
    </div>
  );
}
