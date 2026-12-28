import type { StaticImageData } from "next/image";
import type { Message } from "@/components/ChatPhone";
import atomoAffiliates from "@/images/atomo-affiliates.webp";
import atomoCourse from "@/images/atomo-course.webp";
import atomoPlans from "@/images/atomo-plans.webp";
import atomoStore from "@/images/atomo-store.webp";

export type Shot = { src: StaticImageData; name: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  atWork?: boolean; // built in a job: shown under Experience, not under Projects
  context: string;
  summary: string;
  chat?: Message[]; // an example conversation, shown in a phone
  screenshots?: Shot[];
  screenshotsNote?: string;
  built: { title: string; text: string }[];
  stack: string[];
  links?: { label: string; href: string }[]; // add GitHub or demo links here
};

export const projects: Project[] = [
  {
    slug: "atomo",
    name: "Atomo",
    atWork: true,
    context: "Soft Techpro, back-end developer",
    summary: "An online learning platform with courses, users and interactive lessons. I developed features of its back end in Node.js, TypeScript and MongoDB.",
    screenshots: [
      { src: atomoCourse, name: "A course page", alt: "The page of one Atomo course, in Hebrew" },
      { src: atomoPlans, name: "Subscription plans", alt: "Atomo's subscription plans, in Hebrew" },
      { src: atomoStore, name: "Store", alt: "Atomo's store, in Hebrew" },
      { src: atomoAffiliates, name: "Affiliate programme", alt: "Atomo's affiliate programme page, in Hebrew" },
    ],
    screenshotsNote: "Atomo's public website. My part was in the back end, not in the design of these pages.",
    built: [
      { title: "Course search", text: "Search with filters and pagination." },
      { title: "Live lessons", text: "Scheduling with a date, lecturer and Zoom link, and registration for students." },
      { title: "Subscriptions", text: "Create, update, extend and cancel a subscription." },
      { title: "Scores and badges", text: "Points, badges and milestones that follow a student's progress." },
      { title: "Access by role", text: "The user model, and middleware that checks what each role may do." },
      { title: "Password reset", text: "A reset flow with a token sent by email." },
      { title: "Student tools", text: "Favorites, notes, comments, feedback and viewing history." },
      { title: "Three languages", text: "A translation API for Hebrew, English and French." },
    ],
    stack: ["Node.js", "Express", "TypeScript", "MongoDB", "Mongoose", "Zod", "Postman"],
  },
  {
    slug: "gym-queue",
    name: "Gym queue management",
    context: "Full-stack project",
    summary:
      "A client-server system for a gym: scheduling, queue handling, and different permissions for each role.",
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
    chat: [
      { from: "user", text: "I have an exam tomorrow and I feel stressed." },
      { from: "app", text: "That sounds hard. What worries you most about it?" },
      { from: "user", text: "That I will forget everything." },
      { from: "app", text: "Try writing down the three main topics, and explain each one out loud. Then take a short break." },
      { from: "user", text: "Good idea, thank you." },
    ],
    built: [
      { title: "A local model", text: "Integrated a quantized model through llama.cpp, behind an engine that can be swapped." },
      { title: "A safety layer", text: "Fixed rules validate and filter every model response." },
      { title: "Encrypted storage", text: "Chats are kept in an encrypted SQLite database on the device." },
      { title: "Four platforms", text: "One codebase for Android, Windows, macOS and Linux, in Hebrew and English." },
    ],
    stack: ["Flutter", "Dart", "Riverpod", "llama.cpp", "SQLite", "SQLCipher"],
  },
  {
    slug: "course-management",
    name: "Course management system",
    context: "Back-end developer, short-term projects",
    summary:
      "New back-end features for a software company's existing course system, across old and new .NET.",
    built: [
      { title: "Work in legacy code", text: "Learned an existing MVC system quickly and extended it." },
      { title: "New services", text: "Implemented new services in .NET Core Web API." },
      { title: "On time", text: "Delivered accurately under tight deadlines." },
    ],
    stack: ["C#", ".NET Framework 4.8", ".NET Core", "Web API"],
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
