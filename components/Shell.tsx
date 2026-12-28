import Link from "next/link";
import { profile } from "@/content/profile";

const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

type Props = { intro: React.ReactNode; outro?: React.ReactNode; children?: React.ReactNode };

/** The page frame: name and menu, a green opening, the content, and an optional green closing. */
export function Shell({ intro, outro, children }: Props) {
  return (
    <>
      <header className="on-green z-10 bg-green text-white sm:sticky sm:top-0">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 border-b border-white/15 py-4">
          <Link href="/" className="font-display text-2xl sm:text-3xl">
            {profile.name}
          </Link>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-6 sm:gap-x-10">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-2.5 hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main">
        <div className="on-green bg-green text-white">
          <div className="wrap py-20 sm:py-32">{intro}</div>
        </div>
        {children && <div className="wrap py-20 sm:py-28">{children}</div>}
        {outro}
      </main>
      <footer className="wrap py-10 text-soft">Built with Next.js, TypeScript and Tailwind CSS.</footer>
    </>
  );
}
