"use client";

import { useEffect } from "react";

/** Puts our own Hebrew title in the tab when the browser has translated the page to Hebrew. */
export function HebrewTitle({ title }: { title: string }) {
  useEffect(() => {
    const correct = () => {
      const translated = document.documentElement.classList.contains("translated-rtl");
      if (translated && document.title !== title) document.title = title;
    };
    const watcher = new MutationObserver(correct);
    watcher.observe(document.head, { childList: true, subtree: true, characterData: true });
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    correct();
    return () => watcher.disconnect();
  }, [title]);
  return null;
}
