"use client";


import React from "react";


export default function Logo() {
  return (
    <div className="flex items-center gap-2 cursor-pointer select-none">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-[0_0_20px_rgba(212,175,55,0.4)]" />
      <span className="text-white font-bold tracking-widest text-lg">
        TEKA
      </span>
    </div>
  );
}