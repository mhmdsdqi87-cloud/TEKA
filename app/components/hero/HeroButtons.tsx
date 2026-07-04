"use client";

import { ArrowRight, Play } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-5">

      {/* Primary Button */}
      <button
        className="
          group
          flex
          items-center
          gap-3
          rounded-2xl
          bg-gradient-to-r
          from-[#FFD54A]
          to-[#C89116]
          px-8
          py-4
          font-semibold
          text-black
          transition-all
          duration-300
          hover:scale-[1.04]
          hover:shadow-[0_0_40px_rgba(255,215,64,.45)]
        "
      >
        Launch AI

        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>

      {/* Secondary Button */}
      <button
        className="
          group
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-white/10
          bg-white/[0.03]
          px-8
          py-4
          text-white
          backdrop-blur-xl
          transition-all
          duration-300
          hover:border-yellow-500/30
          hover:bg-white/[0.06]
        "
      >
        <Play
          size={17}
          className="fill-yellow-400 text-yellow-400"
        />

        Watch Demo
      </button>

    </div>
  );
}