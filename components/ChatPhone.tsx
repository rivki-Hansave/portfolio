"use client";

import { useEffect, useRef, useState } from "react";
import { T } from "./T";

export type Message = { from: "user" | "app"; text: string };

/** An example conversation in the app's own design. It plays once, when it comes into view, and stays. */
export function ChatPhone({ messages }: { messages: Message[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.5 },
    );
    if (ref.current) watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mx-auto flex aspect-[456/820] w-full max-w-60 flex-col overflow-hidden rounded-[2rem] border-[7px] border-ink bg-[#f1f1ef] text-[0.7rem] leading-snug text-[#26343a]"
    >
      <p className="border-b border-[#e2e4e2] bg-[#fafaf8] px-4 py-2.5 text-sm font-semibold"><T>Chat</T></p>
      <ul className="flex flex-1 flex-col justify-end gap-2 px-2.5 pb-3">
        {messages.map((message, i) => (
          <li
            key={message.text}
            style={{ transitionDelay: `${i * 1.3}s` }}
            className={`max-w-[84%] rounded-xl px-3 py-2 transition-opacity duration-500 motion-reduce:opacity-100 motion-reduce:transition-none ${
              started ? "opacity-100" : "opacity-0"
            } ${message.from === "user" ? "self-end bg-[#2f6b78] text-white" : "self-start border border-[#e2e4e2] bg-white"}`}
          >
            <span className="sr-only"><T>{message.from === "user" ? "User:" : "App:"}</T> </span>
            <T>{message.text}</T>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex gap-2 bg-[#fafaf8] px-2.5 pt-2.5 pb-4">
        <span className="flex-1 rounded-lg border border-[#c9cfcd] bg-white px-3 py-2 text-[#6a7679]"><T>Write here…</T></span>
        <span className="flex w-8 items-center justify-center rounded-lg bg-[#2f6b78]">
          <svg viewBox="0 0 16 16" className="mirror size-3.5 fill-white"><path d="M1 2l14 6-14 6 2-5 6-1-6-1z" /></svg>
        </span>
      </div>
    </div>
  );
}
