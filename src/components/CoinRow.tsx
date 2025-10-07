"use client";
import React from "react";
import { Coin } from "@/lib/db";

interface CoinRowProps {
  coin: Coin;
}

export default function CoinRow({ coin }: CoinRowProps) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 items-center py-3 border-b border-gray-200 hover:bg-gray-50 transition">
      <div className="text-gray-600 text-sm font-medium">{coin.rank}</div>
      <div className="flex items-center gap-2 col-span-2 sm:col-span-3">
        {/* Lazy image for coin logo */}
        <img
          src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`}
          alt={coin.name}
          className="w-6 h-6 sm:w-8 sm:h-8 rounded-full"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/fallback.png";
          }}
        />

        <div>
          <div className="font-semibold text-gray-800">{coin.name}</div>
          <div className="text-xs text-gray-500">{coin.symbol}</div>
        </div>
      </div>
      <div className="text-sm text-gray-700">
        $
        {coin.priceUsd?.toLocaleString(undefined, {
          maximumFractionDigits: 2,
        }) || "-"}
      </div>
      <div className="hidden sm:block text-sm text-gray-700">
        {coin.marketCap
          ? "$" +
            coin.marketCap.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })
          : "-"}
      </div>
    </div>
  );
}
