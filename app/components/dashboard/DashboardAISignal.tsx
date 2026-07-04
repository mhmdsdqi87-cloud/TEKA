"use client";

export default function DashboardAISignal() {
  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-[30px]
      border
      border-yellow-500/20
      bg-gradient-to-br
      from-yellow-500/10
      via-[#111]
      to-[#090909]
      p-6
      backdrop-blur-3xl
      "
    >
      {/* Glow */}
      <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-yellow-500/15 blur-[90px]" />

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <p className="text-xs uppercase tracking-[0.35em] text-yellow-400">
            AI SIGNAL
          </p>

          <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">
            LIVE
          </span>

        </div>

        <h2 className="mt-5 text-5xl font-black text-white">
          BUY
        </h2>

        <p className="mt-4 text-zinc-400 leading-7">
          TEKA AI detected a strong bullish continuation based on
          momentum, volume, liquidity and whale activity.
        </p>

        <div className="mt-8">

          <div className="flex items-center justify-between">

            <span className="text-sm text-zinc-500">
              Confidence
            </span>

            <span className="font-bold text-yellow-400">
              94%
            </span>

          </div>

          <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">

            <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600" />

          </div>

        </div>

      </div>
    </div>
  );
}