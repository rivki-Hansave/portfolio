"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Shot } from "@/content/projects";

/** Screenshots that change quickly, edge to edge. Hovering or pressing stops them; so does "reduce motion". */
export function Slideshow({ shots }: { shots: Shot[] }) {
  const [current, setCurrent] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (stopped || hovered) return;
    const timer = setInterval(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setCurrent((i) => (i + 1) % shots.length);
    }, 1800);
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
      className="absolute inset-0 cursor-pointer -outline-offset-4!"
    >
      {shots.map((shot, i) => (
        <Image
          key={shot.name}
          src={shot.src}
          alt={shot.alt}
          loading="eager"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </button>
  );
}
