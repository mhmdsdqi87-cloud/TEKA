"use client";

export default function DashboardChart() {
  return (
    <div className="relative mt-8 h-[280px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0B0B]">

      {/* Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.06]
          [background-image:linear-gradient(rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px)]
          [background-size:45px_45px]
        "
      />

      {/* Glow */}

      <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[120px]" />

      {/* Line */}

      <svg
        viewBox="0 0 700 280"
        className="absolute inset-0 h-full w-full"
      >
        <defs>

          <linearGradient id="goldStroke">

            <stop
              offset="0%"
              stopColor="#FFE082"
            />

            <stop
              offset="50%"
              stopColor="#FFD54A"
            />

            <stop
              offset="100%"
              stopColor="#C89116"
            />

          </linearGradient>

          <linearGradient
            id="goldFill"
            x1="0"
            x2="0"
            y1="0"
            y2="1"
          >

            <stop
              offset="0%"
              stopColor="rgba(255,213,74,.35)"
            />

            <stop
              offset="100%"
              stopColor="rgba(255,213,74,0)"
            />

          </linearGradient>

        </defs>

        {/* Area */}

        <path
          d="
          M0 210

          C80 190
          120 150
          180 170

          S280 120
          340 130

          S440 70
          520 90

          S610 40
          700 55

          L700 280

          L0 280

          Z
          "
          fill="url(#goldFill)"
        />

        {/* Line */}

        <path
          d="
          M0 210

          C80 190
          120 150
          180 170

          S280 120
          340 130

          S440 70
          520 90

          S610 40
          700 55
          "
          fill="none"
          stroke="url(#goldStroke)"
          strokeWidth="5"
          strokeLinecap="round"
        />

      </svg>

      {/* Current Price */}

      <div className="absolute right-8 top-6 rounded-xl border border-yellow-500/20 bg-black/60 px-4 py-2 backdrop-blur-xl">

        <p className="text-xs uppercase tracking-[0.3em] text-yellow-400">
          PRICE
        </p>

        <p className="mt-1 text-xl font-bold text-white">
          $109,845
        </p>

      </div>

    </div>
  );
}