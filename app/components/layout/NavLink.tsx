"use client";

import React from "react";

interface Props {
  label: string;
  href?: string;
}

export default function NavLink({ label }: Props) {
  return (
    <div className="text-gray-300 hover:text-yellow-400 transition-all duration-200 cursor-pointer text-sm">
      {label}
    </div>
  );
}