"use client";

import DashboardHeader from "./DashboardHeader";
import DashboardChart from "./DashboardChart";
import DashboardStats from "./DashboardStats";
import DashboardWatchlist from "./DashboardWatchlist";
import DashboardAISignal from "./DashboardAISignal";

export default function Dashboard() {
  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-[42px]
      border
      border-white/10
      bg-[#090909]
      p-8
      backdrop-blur-3xl
      shadow-[0_40px_120px_rgba(0,0,0,.65)]
      "
    >
      <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="relative z-10">

        <DashboardHeader />

        <DashboardChart />

        <DashboardStats />

        <div className="mt-8 grid gap-6 xl:grid-cols-2">

          <DashboardWatchlist />

          <DashboardAISignal />

        </div>

      </div>

    </div>
  );
}