"use client";

const stats = [
  {
    title: "Coins",
    value: "15,000+",
  },
  {
    title: "AI Accuracy",
    value: "96.8%",
  },
  {
    title: "Market Updates",
    value: "24/7",
  },
  {
    title: "Active Users",
    value: "120K+",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">

      {stats.map((item) => (
        <div
          key={item.title}
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-xl
            p-6
            transition-all
            duration-300
            hover:border-yellow-500/40
            hover:-translate-y-2
            hover:shadow-[0_0_35px_rgba(212,175,55,.2)]
          "
        >
          <h2 className="text-3xl font-bold text-white">
            {item.value}
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            {item.title}
          </p>
        </div>
      ))}

    </div>
  );
}