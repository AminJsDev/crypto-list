import React from "react";
import CoinList from "@/components/CoinList";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50">
      <h1 className="text-center text-3xl sm:text-4xl font-bold text-gray-800 pt-10">
        🚀 Top Cryptocurrencies
      </h1>
      <CoinList />
    </main>
  );
}
