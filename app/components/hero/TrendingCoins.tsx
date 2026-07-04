"use client";

const coins = [
  {
    symbol: "BTC",
    price: "$118.2K",
    change: "+2.84%",
    positive: true,
  },
  {
    symbol: "ETH",
    price: "$6.94K",
    change: "+1.42%",
    positive: true,
  },
  {
    symbol: "SOL",
    price: "$312",
    change: "-0.83%",
    positive: false,
  },
  {
    symbol: "BONK",
    price: "$0.000039",
    change: "+8.71%",
    positive: true,
  },
];

export default function TrendingCoins() {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-4">

      <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">
        Trending
      </span>

      {coins.map((coin) => (
        <div
          key={coin.symbol}
          className="
            group
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            px-5
            py-3
            backdrop-blur-2xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-yellow-500/30
            hover:bg-white/[0.06]
          "
        >
          <div>

            <p className="text-sm font-semibold text-white">
              {coin.symbol}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              {coin.price}
            </p>

          </div>

          <div
            className={`text-sm font-semibold ${
              coin.positive
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {coin.change}
          </div>
        </div>
      ))}
    </div>
  );
}