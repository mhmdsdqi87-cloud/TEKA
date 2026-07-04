"use client";

const stats = [
  {
    title: "AI Confidence",
    value: "94%",
    color: "text-yellow-400",
  },
  {
    title: "Fear & Greed",
    value: "74",
    color: "text-green-400",
  },
  {
    title: "24H Volume",
    value: "$2.48B",
    color: "text-white",
  },
  {
    title: "Market Cap",
    value: "$2.15T",
    color: "text-white",
  },
  {
    title: "BTC Dominance",
    value: "61.3%",
    color: "text-yellow-400",
  },
  {
    title: "Open Interest",
    value: "$18.7B",
    color: "text-green-400",
  },
];

export default function DashboardStats() {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-3">

      {stats.map((item) => (
        <div
          key={item.title}
          className="
            group
            relative
            overflow-hidden
            rounded-[26px]
            border
            border-white/10
            bg-white/[0.03]
            p-5
            backdrop-blur-3xl
            transition-all
            duration-500
            hover:-translate-y-1
            hover:border-yellow-500/30
            hover:bg-white/[0.05]
          "
        >
          {/* Glow */}
          <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[80px]" />
          </div>

          <p className="relative text-[11px] uppercase tracking-[0.28em] text-zinc-500">
            {item.title}
          </p>

          <h2
            className={`relative mt-4 text-3xl font-black ${item.color}`}
          >
            {item.value}
          </h2>
        </div>
      ))}

    </div>
  );
}