"use client";

const coins = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: "$109,845",
    change: "+4.26%",
    color: "text-green-400",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: "$7,842",
    change: "+2.41%",
    color: "text-green-400",
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: "$283",
    change: "+8.11%",
    color: "text-green-400",
  },
  {
    symbol: "SUI",
    name: "Sui",
    price: "$3.41",
    change: "+11.80%",
    color: "text-green-400",
  },
  {
    symbol: "XRP",
    name: "Ripple",
    price: "$2.84",
    change: "-1.28%",
    color: "text-red-400",
  },
];

export default function DashboardWatchlist() {
  return (
    <div className="mt-8 rounded-[30px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-3xl">

      <div className="flex items-center justify-between">

        <h2 className="text-lg font-bold text-white">
          Watchlist
        </h2>

        <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          LIVE
        </span>

      </div>

      <div className="mt-6 space-y-4">

        {coins.map((coin) => (
          <div
            key={coin.symbol}
            className="
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-white/5
              bg-black/20
              px-5
              py-4
              transition-all
              duration-300
              hover:border-yellow-500/20
              hover:bg-white/[0.04]
            "
          >
            <div>

              <h3 className="font-bold text-white">
                {coin.symbol}
              </h3>

              <p className="text-sm text-zinc-500">
                {coin.name}
              </p>

            </div>

            <div className="text-right">

              <h3 className="font-semibold text-white">
                {coin.price}
              </h3>

              <p className={`text-sm font-semibold ${coin.color}`}>
                {coin.change}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}