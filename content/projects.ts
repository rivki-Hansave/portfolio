import type { StaticImageData } from "next/image";
import atomoAffiliates from "@/images/atomo-affiliates.webp";
import atomoCourse from "@/images/atomo-course.webp";
import atomoPlans from "@/images/atomo-plans.webp";
import atomoStore from "@/images/atomo-store.webp";

export type Layer = { label: string; fill: string; side: string; ink: string };

export type Shot = { src: StaticImageData; name: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  atWork?: boolean; // built in a job: shown under Experience, not under Projects
  context: string;
  summary: string;
  ground: string;
  layers: Layer[]; // the parts, drawn on the project page
  screenshots?: Shot[]; // shown one after the other
  screenshotsNote?: string;
  built: { title: string; text: string }[];
  stack: string[];
  links?: { label: string; href: string }[]; // add GitHub or demo links here
};

const white = { fill: "#ffffff", side: "#e4e6ee", ink: "#14163a" };
const teal = { fill: "#35b5b0", side: "#0b7a7f", ink: "#ffffff" };
const blue = { fill: "#6f8ff0", side: "#3f5fcb", ink: "#ffffff" };
const navy = { fill: "#30356a", side: "#14163a", ink: "#ffffff" };

export const projects: Project[] = [
  {
    slug: "atomo",
    name: "Atomo",
    atWork: true,
    context: "Soft Techpro, back-end developer",
    summary: "An online learning platform with courses, users and interactive lessons. I developed back-end APIs for it, with authorization and analytics.",
    ground: "#9fb1db",
    layers: [
      { label: "REST APIs", ...white },
      { label: "Authorization", ...teal },
      { label: "Analytics", ...blue },
      { label: "MongoDB", ...navy },
    ],
    screenshots: [
      { src: atomoCourse, name: "A course page", alt: "The page of one Atomo course, in Hebrew" },
      { src: atomoPlans, name: "Subscription plans", alt: "Atomo's subscription plans, in Hebrew" },
      { src: atomoStore, name: "Store", alt: "Atomo's store, in Hebrew" },
      { src: atomoAffiliates, name: "Affiliate programme", alt: "Atomo's affiliate programme page, in Hebrew" },
    ],
    screenshotsNote: "Atomo's public website. My part was in the back end, not in the design of these pages.",
    built: [
      { title: "REST APIs in Node.js", text: "Developed APIs for managing courses, users and interactive learning content." },
      { title: "Authorization", text: "Built the rules for what each user is allowed to reach." },
      { title: "Analytics", text: "Organized learning progress and usage data." },
      { title: "Testing", text: "Tested the APIs with Postman, then located and fixed bugs." },
    ],
    stack: ["Node.js", "MongoDB", "REST", "Postman"],
  },
  {
    slug: "gym-queue",
    name: "Gym queue management",
    context: "Full-stack project",
    summary:
      "A client-server system for a gym: scheduling, queue handling, and different permissions for each role.",
    ground: "#86bfbd",
    layers: [
      { label: "React", ...white },
      { label: "ASP.NET Core", ...blue },
      { label: "SQL Server", ...navy },
    ],
    built: [
      { title: "The whole system", text: "Designed and built both sides, from the React interface to the database." },
      { title: "The back end", text: "Developed the C# and ASP.NET Core server on top of SQL Server." },
      { title: "Access by role", text: "Each user can only reach the actions their role allows." },
      { title: "Secure communication", text: "Protected the traffic between the front end and the server." },
    ],
    stack: ["C#", "ASP.NET Core", "React", "SQL Server"],
  },
  {
    slug: "on-device-chat",
    name: "On-device AI chat",
    atWork: true,
    context: "StartupAI, sole developer",
    summary:
      "A chat app whose language model runs on the user's own device, so conversations never go through a network.",
    ground: "#1d2050",
    layers: [
      { label: "Flutter", ...white },
      { label: "Safety layer", ...teal },
      { label: "Local LLM", ...blue },
      { label: "SQLCipher", ...white },
    ],
    built: [
      { title: "A local model", text: "Integrated a quantized model through llama.cpp, behind an engine that can be swapped." },
      { title: "A safety layer", text: "Fixed rules validate and filter every model response." },
      { title: "Encrypted storage", text: "Chats are kept in an encrypted SQLite database, protected by a PIN." },
      { title: "Four platforms", text: "One codebase for Android, Windows, macOS and Linux, with right-to-left support." },
    ],
    stack: ["Flutter", "Dart", "Riverpod", "llama.cpp", "SQLite", "SQLCipher"],
  },
  {
    slug: "course-management",
    name: "Course management system",
    context: "Back-end developer, short-term projects",
    summary:
      "New back-end features for a software company's existing course system, across old and new .NET.",
    ground: "#d8a48f",
    layers: [
      { label: "Legacy MVC", ...navy },
      { label: ".NET Core API", ...teal },
    ],
    built: [
      { title: "Work in legacy code", text: "Learned an existing MVC system quickly and extended it." },
      { title: "New services", text: "Implemented new services in .NET Core Web API." },
      { title: "On time", text: "Delivered accurately under tight deadlines." },
    ],
    stack: ["C#", ".NET Framework 4.8", ".NET Core", "Web API"],
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
