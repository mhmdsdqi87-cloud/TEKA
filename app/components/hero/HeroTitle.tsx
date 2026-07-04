"use client";

export default function HeroTitle() {
  return (
    <div className="max-w-[760px]">

      {/* Badge */}
      <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-5 py-2 backdrop-blur-xl">

        <span className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />

        <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-yellow-400">
          TEKA AI ENGINE
        </span>

      </div>

      {/* Title */}
      <h1
        className="
          text-[56px]
          font-black
          leading-[0.95]
          tracking-[-0.06em]
          text-white
          sm:text-[72px]
          xl:text-[88px]
        "
      >
        The Future
        <br />

        of

        <br />

        <span
          className="
            bg-gradient-to-r
            from-[#FFF6C7]
            via-[#FFD54A]
            to-[#C89116]
            bg-clip-text
            text-transparent
          "
        >
          Crypto Intelligence
        </span>

      </h1>

    </div>
  );
}