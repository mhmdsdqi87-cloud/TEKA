"use client";

import HeroLogo from "./HeroLogo";
import HeroTitle from "./HeroTitle";
import HeroSubtitle from "./HeroSubtitle";
import SearchInput from "./SearchInput";
import TrendingCoins from "./TrendingCoins";
import HeroButtons from "./HeroButtons";

export default function HeroLeft() {
  return (
    <div className="flex flex-col items-start justify-center">

      {/* LOGO */}
      <div className="mb-14 flex w-full justify-center lg:justify-start">
        <HeroLogo />
      </div>

      {/* TITLE */}
      <div className="max-w-[760px]">
        <HeroTitle />
      </div>

      {/* SUBTITLE */}
      <div className="mt-8 max-w-[620px]">
        <HeroSubtitle />
      </div>

      {/* SEARCH */}
      <div className="mt-14 w-full max-w-[640px]">
        <SearchInput />
      </div>

      {/* TRENDING */}
      <div className="mt-10">
        <TrendingCoins />
      </div>

      {/* BUTTONS */}
      <div className="mt-10">
        <HeroButtons />
      </div>

      {/* STATS */}
      <div className="mt-16 flex flex-wrap gap-10">

        <div>
          <h2 className="text-3xl font-bold text-white">
            500K+
          </h2>

          <p className="text-sm text-zinc-500">
            Active Users
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white">
            $18B+
          </h2>

          <p className="text-sm text-zinc-500">
            Daily Volume
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white">
            94%
          </h2>

          <p className="text-sm text-zinc-500">
            AI Accuracy
          </p>
        </div>

      </div>

    </div>
  );
}