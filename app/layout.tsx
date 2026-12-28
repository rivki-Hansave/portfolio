import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { T } from "@/components/T";
import { profile } from "@/content/profile";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: { default: `${profile.name}, ${profile.role.toLowerCase()}`, template: `%s | ${profile.name}` },
  description:
    "Portfolio of Rivka Hansave, a software developer working with C#, ASP.NET Core, React, TypeScript and SQL.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth">
      <body className="font-sans leading-relaxed antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">
          <T>Skip to content</T>
        </a>
        {children}
      </body>
    </html>
  );
}
