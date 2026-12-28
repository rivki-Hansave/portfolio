import { hebrew } from "@/content/hebrew";

/**
 * A text on the site. Browsers may translate the page automatically, and get names and terms wrong,
 * so our own Hebrew (content/hebrew.ts) is shown when that happens. The switch is in globals.css.
 */
export function T({ children }: { children: string }) {
  const translation = hebrew[children];
  if (!translation) return <span translate="no" dir="ltr">{children}</span>;
  return (
    <span translate="no">
      <span className="in-english">{children}</span>
      <span className="in-hebrew" lang="he" dir="rtl">{translation}</span>
    </span>
  );
}
