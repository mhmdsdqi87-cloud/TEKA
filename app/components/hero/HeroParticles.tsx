"use client";

export default function HeroParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Particle 1 */}
      <div
        className="
          absolute
          left-[12%]
          top-[18%]
          h-2
          w-2
          animate-pulse
          rounded-full
          bg-yellow-400
          shadow-[0_0_25px_rgba(250,204,21,.9)]
        "
      />

      {/* Particle 2 */}
      <div
        className="
          absolute
          left-[28%]
          top-[65%]
          h-1.5
          w-1.5
          animate-pulse
          rounded-full
          bg-yellow-500
          shadow-[0_0_18px_rgba(250,204,21,.8)]
        "
      />

      {/* Particle 3 */}
      <div
        className="
          absolute
          right-[15%]
          top-[20%]
          h-3
          w-3
          animate-pulse
          rounded-full
          bg-yellow-300
          shadow-[0_0_35px_rgba(250,204,21,.9)]
        "
      />

      {/* Particle 4 */}
      <div
        className="
          absolute
          right-[25%]
          bottom-[18%]
          h-2
          w-2
          animate-pulse
          rounded-full
          bg-yellow-500
          shadow-[0_0_25px_rgba(250,204,21,.8)]
        "
      />

      {/* Particle 5 */}
      <div
        className="
          absolute
          left-1/2
          top-[12%]
          h-1.5
          w-1.5
          animate-ping
          rounded-full
          bg-yellow-400
        "
      />

      {/* Blur Glow */}
      <div className="absolute left-[20%] top-[30%] h-40 w-40 rounded-full bg-yellow-500/5 blur-[120px]" />

      <div className="absolute right-[20%] bottom-[20%] h-52 w-52 rounded-full bg-yellow-400/5 blur-[140px]" />

    </div>
  );
}