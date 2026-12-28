import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });

export const metadata: Metadata = {
  title: { default: `${profile.name}, ${profile.role.toLowerCase()}`, template: `%s | ${profile.name}` },
  description:
    "Portfolio of Rivka Hansave, a software developer working with C#, ASP.NET Core, React, TypeScript and SQL.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans text-lg leading-relaxed antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
