"use client";

import DashboardPreview from "../dashboard/DashboardPreview";
import HeroScrollReveal from "./HeroScrollReveal";

export default function HeroRight() {
  return (
    <HeroScrollReveal delay={250}>
      <div className="relative flex w-full items-center justify-center">

        {/* Background Glow */}
        <div className="absolute h-[750px] w-[750px] rounded-full bg-yellow-500/10 blur-[220px]" />

        {/* Floating Glow */}
        <div className="absolute -right-20 top-20 h-52 w-52 rounded-full bg-yellow-400/10 blur-[120px]" />

        {/* Dashboard */}
        <div
          className="
            relative
            w-full
            max-w-[640px]
            rounded-[40px]
            border
            border-white/10
            bg-gradient-to-br
            from-white/[0.05]
            to-white/[0.02]
            p-5
            backdrop-blur-[40px]
            shadow-[0_50px_120px_rgba(0,0,0,.65)]
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-yellow-500/30
          "
        >
          <DashboardPreview />
        </div>

        {/* AI Card */}
        <div
          className="
            absolute
            -left-12
            top-10
            hidden
            xl:flex
            flex-col
            rounded-3xl
            border
            border-white/10
            bg-black/70
            px-6
            py-5
            backdrop-blur-3xl
            shadow-[0_20px_50px_rgba(0,0,0,.5)]
          "
        >
          <span className="text-xs uppercase tracking-[0.3em] text-yellow-400">
            AI SCORE
          </span>

          <span className="mt-3 text-5xl font-black text-white">
            94%
          </span>

          <span className="mt-2 text-sm text-zinc-500">
            High Confidence
          </span>
        </div>

        {/* BTC Card */}
        <div
          className="
            absolute
            -bottom-10
            right-8
            hidden
            xl:flex
            flex-col
            rounded-3xl
            border
            border-white/10
            bg-black/70
            px-6
            py-5
            backdrop-blur-3xl
            shadow-[0_20px_50px_rgba(0,0,0,.5)]
          "
        >
          <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            BTC TREND
          </span>

          <span className="mt-3 text-3xl font-bold text-green-400">
            Bullish ↗
          </span>
        </div>

      </div>
    </HeroScrollReveal>
  );
}