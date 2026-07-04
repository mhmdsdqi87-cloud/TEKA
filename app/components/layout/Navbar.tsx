"use client";

import Logo from "./Logo";
import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">

      <div className="mx-auto mt-5 w-[95%] max-w-[1450px]">

        <div
          className="
            flex
            items-center
            justify-between
            rounded-3xl
            border
            border-white/10
            bg-black/40
            px-8
            py-5
            backdrop-blur-3xl
            shadow-[0_20px_60px_rgba(0,0,0,.45)]
          "
        >
          {/* Logo */}
          <Logo />

          {/* Menu */}
          <nav className="hidden items-center gap-10 lg:flex">
            <NavLink label="Markets" />
            <NavLink label="AI" />
            <NavLink label="News" />
            <NavLink label="About" />
          </nav>

          {/* Right */}
          <div className="flex items-center gap-4">

            <button
              className="
                text-sm
                font-medium
                text-zinc-400
                transition
                hover:text-white
              "
            >
              Login
            </button>

            <button
              className="
                rounded-full
                bg-gradient-to-r
                from-[#FFD54A]
                to-[#C89116]
                px-6
                py-3
                font-semibold
                text-black
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_35px_rgba(234,179,8,.45)]
              "
            >
              Get Started
            </button>

          </div>

        </div>

      </div>

    </header>
  );
}