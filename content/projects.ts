export type Layer = { label: string; fill: string; side: string; ink: string };

export type Project = {
  slug: string;
  name: string;
  context: string;
  summary: string;
  ground: string;
  layers: Layer[];
  built: { title: string; text: string }[];
  stack: string[];
  links?: { label: string; href: string }[]; // add GitHub or demo links here
};

const blue = { fill: "#4a63f0", side: "#2743e3", ink: "#ffffff" };
const red = { fill: "#ff7a5c", side: "#c93a1e", ink: "#ffffff" };
const white = { fill: "#ffffff", side: "#e9e4d6", ink: "#17141f" };
const dark = { fill: "#3a3548", side: "#17141f", ink: "#ffffff" };

export const siteLayers: Layer[] = [
  { label: "Interface", ...white },
  { label: "API", ...red },
  { label: "Database", ...blue },
];

export const projects: Project[] = [
  {
    slug: "gym-queue",
    name: "Gym queue management",
    context: "Full-stack project",
    summary:
      "A client-server system for a gym: scheduling, queue handling, and different permissions for each role.",
    ground: "#ffb3a1",
    layers: [
      { label: "React", ...white },
      { label: "ASP.NET Core", ...blue },
      { label: "SQL Server", ...dark },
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
    ground: "#b9c4ff",
    layers: [
      { label: "Flutter", ...white },
      { label: "Safety layer", ...red },
      { label: "Local LLM", ...dark },
      { label: "SQLCipher", ...blue },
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
    ground: "#40d9cf",
    layers: [
      { label: "Legacy MVC", ...dark },
      { label: ".NET Core API", ...red },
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
