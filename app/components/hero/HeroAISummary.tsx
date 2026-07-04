"use client";

export default function HeroAISummary() {
  return (
    <div className="mt-14 w-full max-w-3xl">

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-6">

        <div className="flex items-center justify-between">

          <h3 className="text-sm text-gray-400">
            AI Market Insight
          </h3>

          <div className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

        </div>

        <p className="mt-4 text-sm leading-7 text-gray-300">
          Bitcoin is showing strong bullish momentum with increasing volume inflow.
          Ethereum is stabilizing above key support levels, while altcoins are
          preparing for short-term volatility expansion.
        </p>

        <div className="mt-5 flex items-center gap-4 text-xs text-gray-500">

          <span className="rounded-full border border-white/10 px-3 py-1">
            Real-time AI
          </span>

          <span className="rounded-full border border-white/10 px-3 py-1">
            Market Analysis
          </span>

          <span className="rounded-full border border-white/10 px-3 py-1">
            TEKA Engine
          </span>

        </div>

      </div>

    </div>
  );
}