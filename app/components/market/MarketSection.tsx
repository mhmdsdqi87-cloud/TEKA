import MarketCard from "./MarketCard";

export default function MarketSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <h2 className="mb-10 text-4xl font-bold">
        Trending Markets
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        <MarketCard
          symbol="BTC"
          name="Bitcoin"
          price="$118,500"
          change={2.84}
        />

        <MarketCard
          symbol="ETH"
          name="Ethereum"
          price="$6,420"
          change={1.31}
        />

        <MarketCard
          symbol="SOL"
          name="Solana"
          price="$284"
          change={8.21}
        />

        <MarketCard
          symbol="BNB"
          name="BNB"
          price="$920"
          change={-0.74}
        />

      </div>
    </section>
  );
}