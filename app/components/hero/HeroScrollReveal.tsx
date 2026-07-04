"use client";

import { useEffect, useState } from "react";

interface HeroScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
}

export default function HeroScrollReveal({
  children,
  delay = 0,
}: HeroScrollRevealProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`
        transition-all
        duration-700
        ease-out
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }
      `}
    >
      {children}
    </div>
  );
}