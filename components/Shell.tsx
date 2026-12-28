import Link from "next/link";
import { profile } from "@/content/profile";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

/** The page frame: a quiet panel that stays in place, with the content beside it. */
export function Shell({ panel, children }: { panel: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[minmax(17rem,27%)_minmax(0,1fr)]">
      <header className="bg-panel px-6 py-8 sm:px-10 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:py-10 xl:pl-16">
        <Link href="/" className="inline-flex items-center gap-3 font-semibold">
          <Mark />
          {profile.name}
        </Link>
        <div className="mt-10 lg:mt-20">{panel}</div>
      </header>
      <div className="px-6 sm:px-10 xl:px-20">
        <nav aria-label="Main" className="py-5 lg:py-10">
          <ul className="flex flex-wrap gap-x-7 sm:gap-x-10">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-2.5 font-medium underline-offset-8 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main id="main" className="max-w-5xl pt-4 pb-16 lg:pt-10">
          {children}
        </main>
        <footer className="max-w-5xl border-t border-panel py-8 text-sm text-soft">
          Built with Next.js, TypeScript and Tailwind CSS.
        </footer>
      </div>
    </div>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-11" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#14163a" />
      <path d="M16 14l10 5-10 5-10-5z" fill="#7d88a9" />
      <path d="M16 7l10 5-10 5-10-5z" fill="#fff" />
    </svg>
  );
}
