import React from "react";

export default function Skeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="grid grid-cols-4 sm:grid-cols-6 items-center py-3 border-b border-gray-100"
        >
          <div className="h-4 w-6 bg-gray-200 rounded"></div>
          <div className="col-span-2 sm:col-span-3 flex items-center gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full" />
            <div className="flex flex-col gap-1">
              <div className="h-3 w-24 bg-gray-200 rounded"></div>
              <div className="h-2 w-12 bg-gray-100 rounded"></div>
            </div>
          </div>
          <div className="h-4 w-12 bg-gray-200 rounded"></div>
          <div className="hidden sm:block h-4 w-24 bg-gray-100 rounded"></div>
        </div>
      ))}
    </div>
  );
}
