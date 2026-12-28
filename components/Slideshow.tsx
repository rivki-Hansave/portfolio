"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Shot } from "@/content/projects";

/** Screenshots that fade from one to the next. They stay still for visitors who prefer less motion. */
export function Slideshow({ shots, captions }: { shots: Shot[]; captions?: boolean }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || shots.length < 2) return;
    const timer = setInterval(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setCurrent((i) => (i + 1) % shots.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [playing, shots.length]);

  return (
    <div className="on-green w-full">
      <div className="relative aspect-[1280/660] overflow-hidden bg-white shadow-[0_30px_60px_-25px_rgb(16_35_31/0.55)]">
        {shots.map((shot, i) => (
          <Image
            key={shot.name}
            src={shot.src}
            alt={shot.alt}
            aria-hidden={i !== current}
            className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      {shots.length > 1 && (
        <div className="mt-5 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause the pictures" : "Play the pictures"}
            className="mr-2 flex size-8 cursor-pointer items-center justify-center"
          >
            <svg viewBox="0 0 12 12" className="size-3.5 fill-white" aria-hidden="true">
              {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}
            </svg>
          </button>
          {shots.map((shot, i) => (
            <button
              key={shot.name}
              type="button"
              aria-label={`Show: ${shot.name}`}
              aria-current={i === current}
              onClick={() => {
                setCurrent(i);
                setPlaying(false);
              }}
              className="flex h-8 max-w-14 flex-1 cursor-pointer items-center"
            >
              <span className={`w-full ${i === current ? "h-[3px] bg-gold" : "h-px bg-white/60"}`} />
            </button>
          ))}
        </div>
      )}
      {captions && <p className="mt-2 text-white">{shots[current].name}</p>}
    </div>
  );
}
