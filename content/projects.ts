import type { StaticImageData } from "next/image";
import atomoCourses from "@/images/atomo-courses.webp";

export type Layer = { label: string; fill: string; side: string; ink: string };

export type Project = {
  slug: string;
  name: string;
  context: string;
  summary: string;
  ground: string;
  layers: Layer[]; // drawn as the picture until there is a screenshot
  screenshots?: { src: StaticImageData; alt: string; caption: string }[]; // the first one is the tile
  built: { title: string; text: string }[];
  stack: string[];
  links?: { label: string; href: string }[]; // add GitHub or demo links here
};

const white = { fill: "#ffffff", side: "#e4e6ee", ink: "#14163a" };
const mist = { fill: "#c3c9da", side: "#a4adc5", ink: "#14163a" };
const slate = { fill: "#7d88a9", side: "#5d6889", ink: "#ffffff" };
const navy = { fill: "#30356a", side: "#14163a", ink: "#ffffff" };

export const projects: Project[] = [
  {
    slug: "atomo",
    name: "Atomo",
    context: "Soft Techpro, back-end developer",
    summary: "An online learning platform with courses, users and interactive lessons. I worked on part of its back end.",
    ground: "#d3d9e6",
    layers: [
      { label: "Node.js API", ...white },
      { label: "MongoDB", ...navy },
    ],
    screenshots: [
      {
        src: atomoCourses,
        alt: "The course catalogue on the Atomo website, in Hebrew",
        caption: "The course catalogue on Atomo's public website. My part was in the back end, not in this page's design.",
      },
    ],
    built: [
      { title: "REST APIs", text: "Developed APIs for managing courses, users and interactive learning content." },
      { title: "Authorization", text: "Built the rules for what each user is allowed to reach." },
      { title: "Analytics", text: "Organized learning progress and usage data." },
      { title: "Testing", text: "Tested the APIs with Postman, then located and fixed bugs." },
    ],
    stack: ["Node.js", "MongoDB", "REST", "Postman"],
    links: [{ label: "Visit atomo.co.il", href: "https://atomo.co.il/" }],
  },
  {
    slug: "gym-queue",
    name: "Gym queue management",
    context: "Full-stack project",
    summary:
      "A client-server system for a gym: scheduling, queue handling, and different permissions for each role.",
    ground: "#dfe2ea",
    layers: [
      { label: "React", ...white },
      { label: "ASP.NET Core", ...slate },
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
    context: "StartupAI, sole developer",
    summary:
      "A chat app whose language model runs on the user's own device, so conversations never go through a network.",
    ground: "#1d2050",
    layers: [
      { label: "Flutter", ...white },
      { label: "Safety layer", ...mist },
      { label: "Local LLM", ...slate },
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
    ground: "#e8dedf",
    layers: [
      { label: "Legacy MVC", ...navy },
      { label: ".NET Core API", ...mist },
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
