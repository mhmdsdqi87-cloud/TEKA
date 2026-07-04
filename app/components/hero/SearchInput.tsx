"use client";

import { Search } from "lucide-react";

export default function SearchInput() {
  return (
    <div className="relative w-full max-w-[680px]">

      {/* Glow */}
      <div className="absolute inset-0 rounded-[28px] bg-yellow-500/10 blur-3xl" />

      {/* Search Box */}
      <div
        className="
          relative
          flex
          items-center
          gap-5
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.04]
          px-7
          py-5
          backdrop-blur-3xl
          transition-all
          duration-500
          hover:border-yellow-500/25
          focus-within:border-yellow-400/40
          focus-within:bg-white/[0.06]
        "
      >
        {/* Icon */}
        <Search
          size={22}
          className="text-yellow-400"
        />

        {/* Input */}
        <input
          type="text"
          placeholder="Search Bitcoin, Ethereum, Solana..."
          className="
            flex-1
            bg-transparent
            text-[17px]
            text-white
            placeholder:text-zinc-500
            outline-none
          "
        />

        {/* Button */}
        <button
          className="
            rounded-2xl
            bg-gradient-to-r
            from-yellow-400
            to-yellow-600
            px-6
            py-3
            text-sm
            font-semibold
            text-black
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_0_30px_rgba(234,179,8,.45)]
          "
        >
          Analyze
        </button>

      </div>

    </div>
  );
}