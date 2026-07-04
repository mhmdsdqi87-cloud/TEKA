"use client";

const cards = [
  {
    title: "Market Cap",
    value: "$2.41T",
    sub: "+3.2%",
    color: "text-green-400",
  },
  {
    title: "Fear & Greed",
    value: "74",
    sub: "Greed",
    color: "text-yellow-400",
  },
  {
    title: "Active Coins",
    value: "12,438",
    sub: "Listed",
    color: "text-white",
  },
  {
    title: "AI Signals",
    value: "94%",
    sub: "Accuracy",
    color: "text-green-400",
  },
];

export default function HeroMarketCards() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-4">

      {cards.map((card) => (
        <div
          key={card.title}
          className="
            group
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-5
            backdrop-blur-2xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-yellow-500/30
            hover:bg-white/[0.06]
          "
        >
          <p className="text-xs text-zinc-500">
            {card.title}
          </p>

          <p className="mt-3 text-2xl font-bold text-white">
            {card.value}
          </p>

          <p className={`mt-2 text-sm ${card.color}`}>
            {card.sub}
          </p>
        </div>
      ))}

    </div>
  );
}