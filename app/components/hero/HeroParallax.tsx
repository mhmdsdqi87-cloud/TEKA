"use client";

import { useEffect, useState } from "react";

export default function HeroParallax() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10">

      {/* Layer 1 (far) */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          transform: `translateY(${offset * 0.2}px)`,
        }}
      >
        <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[160px]" />
      </div>

      {/* Layer 2 (mid glow) */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          transform: `translateY(${offset * 0.4}px)`,
        }}
      >
        <div className="absolute bottom-10 right-10 h-[400px] w-[400px] rounded-full bg-yellow-400/10 blur-[140px]" />
      </div>

      {/* Grid layer */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          transform: `translateY(${offset * 0.1}px)`,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

    </div>
  );
}