import Link from "next/link";
import { profile } from "@/content/profile";

const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

/** The page frame: name and menu on top, a tinted band that opens the page, then the content. */
export function Shell({ intro, children }: { intro: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <header className="z-10 bg-white sm:sticky sm:top-0">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-3 sm:py-4">
          <Link href="/" className="inline-flex items-center gap-3 text-xl font-semibold">
            <Mark />
            {profile.name}
          </Link>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-6 sm:gap-x-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-2.5 font-medium hover:text-teal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main">
        <div className="bg-deep text-white">
          <div className="wrap py-12 sm:py-16">{intro}</div>
        </div>
        <div className="wrap py-12 sm:py-16">{children}</div>
      </main>
      <footer className="wrap py-8 text-sm text-soft">Built with Next.js, TypeScript and Tailwind CSS.</footer>
    </>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-11" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#14163a" />
      <path d="M16 14l10 5-10 5-10-5z" fill="#35b5b0" />
      <path d="M16 7l10 5-10 5-10-5z" fill="#fff" />
    </svg>
  );
}
