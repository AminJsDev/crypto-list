"use client";
import React from "react";

interface ShowMoreButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function ShowMoreButton({ onClick, disabled }: ShowMoreButtonProps) {
  return (
    <div className="flex justify-center my-6">
      <button
        onClick={onClick}
        disabled={disabled}
        className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-400 transition"
      >
        {disabled ? "No more coins" : "Show More"}
      </button>
    </div>
  );
}
