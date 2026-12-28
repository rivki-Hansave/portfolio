"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Shot } from "@/content/projects";

/** Screenshots that change slowly, edge to edge. Hovering or pressing stops them; so does "reduce motion". */
export function Slideshow({ shots }: { shots: Shot[] }) {
  const [current, setCurrent] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (stopped || hovered) return;
    const timer = setInterval(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setCurrent((i) => (i + 1) % shots.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [stopped, hovered, shots.length]);

  return (
    <button
      type="button"
      aria-pressed={stopped}
      aria-label="Stop the changing pictures"
      onClick={() => setStopped(!stopped)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative block aspect-[1280/660] w-full cursor-pointer overflow-hidden border border-panel"
    >
      {shots.map((shot, i) => (
        <Image
          key={shot.name}
          src={shot.src}
          alt={shot.alt}
          loading="eager"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </button>
  );
}
