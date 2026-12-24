import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import { profile } from "@/content/profile";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

export const metadata: Metadata = {
  title: { default: `${profile.name}, ${profile.role.toLowerCase()}`, template: `%s | ${profile.name}` },
  description:
    "Portfolio of Rivka Hansave, a software developer working with C#, ASP.NET Core, React, TypeScript and SQL.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={schibsted.variable} data-scroll-behavior="smooth">
      <body className="font-sans text-[17px] leading-relaxed antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">
          Skip to content
        </a>
        <header className="z-10 bg-ink sm:sticky sm:top-0 text-white on-dark">
          <nav aria-label="Main" className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6">
            <Link href="/" className="py-2 text-lg font-bold">
              {profile.name}
            </Link>
            <ul className="flex gap-5 text-base">
              <li><Link className="block py-2.5 hover:text-turquoise" href="/#projects">Projects</Link></li>
              <li><Link className="block py-2.5 hover:text-turquoise" href="/#experience">Experience</Link></li>
              <li><Link className="block py-2.5 hover:text-turquoise" href="/#contact">Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer id="contact" className="bg-ink py-16 text-white on-dark sm:py-24">
          <div className="wrap">
            <h2 className="max-w-2xl text-4xl leading-tight font-bold text-balance sm:text-5xl">Hiring a developer? Write to me.</h2>
            <p className="mt-4 max-w-xl text-white/80">
              Tell me about the role or the project, and I will get back to you by email.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a className="button border-turquoise bg-turquoise text-ink hover:bg-white" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="button hover:bg-white hover:text-ink" href={profile.cv} target="_blank" rel="noopener">
                Open my CV (PDF)
              </a>
            </div>
            <p className="mt-16 text-sm text-white/70">Built with Next.js, TypeScript and Tailwind CSS.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
