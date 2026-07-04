"use client";

export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between">

      <div>

        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
          LIVE MARKET
        </p>

        <h2 className="mt-2 text-3xl font-black text-white">
          Bitcoin
        </h2>

      </div>

      <div className="text-right">

        <p className="text-4xl font-black text-white">
          $109,845
        </p>

        <div className="mt-2 flex items-center justify-end gap-2">

          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

          <span className="text-sm font-semibold text-green-400">
            +4.26%
          </span>

        </div>

      </div>

    </div>
  );
}