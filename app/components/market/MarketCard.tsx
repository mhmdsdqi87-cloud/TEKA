type MarketCardProps = {
  symbol: string;
  name: string;
  price: string;
  change: number;
};

export default function MarketCard({
  symbol,
  name,
  price,
  change,
}: MarketCardProps) {
  const positive = change >= 0;

  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#111111] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_0_25px_rgba(212,175,55,0.18)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold">{symbol}</h3>
          <p className="text-sm text-gray-400">{name}</p>
        </div>

        <div
          className={`rounded-lg px-3 py-1 text-sm font-semibold ${
            positive
              ? "bg-green-500/15 text-green-400"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          {positive ? "+" : ""}
          {change}%
        </div>
      </div>

      <p className="mt-6 text-3xl font-bold">{price}</p>
    </div>
  );
}