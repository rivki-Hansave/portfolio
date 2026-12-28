import Link from "next/link";
import { profile } from "@/content/profile";

const nav = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

type Props = {
  intro: React.ReactNode;
  bands?: boolean; // the children are full-width bands that set their own margins
  children: React.ReactNode;
};

/** The page frame: name and menu on top, a navy band that opens the page, then the content. */
export function Shell({ intro, bands, children }: Props) {
  return (
    <>
      <header className="z-10 bg-tint sm:sticky sm:top-0">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-3 sm:py-5">
          <Link href="/" className="text-xl font-semibold">
            {profile.name}
          </Link>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-6 text-[0.95rem] sm:gap-x-10">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-2.5 underline-offset-8 hover:text-blue hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main">
        <div className="bg-linear-to-br from-ink from-40% to-[#2a2d80] text-white">
          <div className="wrap py-12 sm:py-16">{intro}</div>
        </div>
        {bands ? children : <div className="wrap py-14 sm:py-20">{children}</div>}
      </main>
      <footer className={bands ? "bg-ink text-white/75" : "text-soft"}>
        <p className="wrap py-8 text-sm">Built with Next.js, TypeScript and Tailwind CSS.</p>
      </footer>
    </>
  );
}
