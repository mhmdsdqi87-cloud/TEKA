"use client";

import DashboardHeader from "./DashboardHeader";
import DashboardChart from "./DashboardChart";
import DashboardStats from "./DashboardStats";

export default function DashboardPreview() {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[36px]
        border
        border-white/10
        bg-[#090909]
        p-7
      "
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-yellow-500/10 blur-[150px]" />

      <div className="absolute -left-24 bottom-0 h-[250px] w-[250px] rounded-full bg-yellow-500/5 blur-[120px]" />

      <div className="relative z-10">

        <DashboardHeader />

        <DashboardChart />

        <DashboardStats />

      </div>
    </div>
  );
}