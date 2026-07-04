"use client";

export default function HeroBackground() {
  return (
    <>
      {/* Main Background */}
      <div className="absolute inset-0 bg-[#040404]" />

      {/* Gold Glow */}
      <div className="absolute left-1/2 top-[18%] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[220px]" />

      {/* Left Glow */}
      <div className="absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-yellow-400/5 blur-[180px]" />

      {/* Right Glow */}
      <div className="absolute -right-52 bottom-0 h-[650px] w-[650px] rounded-full bg-yellow-500/5 blur-[220px]" />

      {/* Top Light */}
      <div className="absolute left-1/2 top-0 h-[240px] w-[900px] -translate-x-1/2 bg-gradient-to-b from-yellow-500/10 to-transparent blur-[140px]" />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.035]
          [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)]
          [background-size:70px_70px]
        "
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#040404_100%)]" />
    </>
  );
}