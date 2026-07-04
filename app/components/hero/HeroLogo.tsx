"use client";

import Image from "next/image";

export default function HeroLogo() {
  return (
    <div className="relative flex items-center justify-center">

      {/* Soft Gold Glow */}
      <div className="absolute h-[340px] w-[340px] rounded-full bg-yellow-500/12 blur-[140px] animate-pulse" />

      {/* Light Ring */}
      <div className="absolute h-[210px] w-[210px] rounded-full border border-yellow-500/15" />

      {/* Second Ring */}
      <div className="absolute h-[250px] w-[250px] rounded-full border border-white/5" />

      {/* Floating Logo */}
      <div
        className="
          relative
          animate-[float_6s_ease-in-out_infinite]
        "
      >
        <Image
          src="/logo.png"
          alt="TEKA"
          width={128}
          height={128}
          priority
          style={{
            width: "128px",
            height: "128px",
          }}
          className="
            select-none
            drop-shadow-[0_0_45px_rgba(234,179,8,.55)]
          "
        />
      </div>

    </div>
  );
}