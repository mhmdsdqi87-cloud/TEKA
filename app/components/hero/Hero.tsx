"use client";

import HeroBackground from "./HeroBackground";
import HeroParticles from "./HeroParticles";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";
import HeroScrollReveal from "./HeroScrollReveal";

export default function Hero() {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden bg-[#040404]"
    >
      <HeroBackground />
      <HeroParticles />

      <HeroScrollReveal>
        <div className="relative z-10 flex min-h-screen items-center">

          <div className="mx-auto w-full max-w-[1550px] px-10">

            <div
              className="
                grid
                items-center
                gap-20
                lg:grid-cols-[1.05fr_.95fr]
              "
            >
              <HeroLeft />

              <HeroRight />

            </div>

          </div>

        </div>
      </HeroScrollReveal>

    </section>
  );
}