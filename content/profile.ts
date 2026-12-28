// Personal details and work history. Edit the text here; the pages read from it.

export const profile = {
  name: "Rivka Hansave",
  role: "Software developer",
  intro: "I build web systems from the database to the screen, mainly with C#, ASP.NET Core and SQL Server.",
  email: "RivkiHansave@gmail.com",
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Rivka_Hansave_CV.pdf`,
};

export const jobs = [
  {
    title: "AI Engineer / Mobile Developer",
    company: "StartupAI",
    slug: "on-device-chat", // the page with the details, in projects.ts
    years: "2026",
    points: [
      "Sole developer of a cross-platform chat app, from specification to implementation.",
      "Runs a language model on the device itself, with a safety layer that checks its answers.",
      "One codebase for Android, Windows, macOS and Linux.",
    ],
  },
  {
    title: "Software Developer",
    company: "Soft Techpro Ltd",
    slug: "atomo",
    years: "2025",
    points: [
      "Developed REST APIs in Node.js for the Atomo digital learning platform.",
      "Built authorization and analytics for learning progress and usage data.",
      "Tested the APIs with Postman, then located and fixed the bugs.",
    ],
  },
];

export const education = [
  {
    title: "Software Engineering Studies, Mahat",
    place: "KamaTech / UltraCode",
    years: "2024 – 2025",
  },
  {
    title: "High School Diploma Equivalent",
    place: "Saled Institute. Five units in Mathematics and English",
    years: "2020 – 2023",
  },
];

export const skills = [
  { area: "Back end", items: "C#, ASP.NET Core, Web API, MVC, Entity Framework, Node.js, Python, Java, Spring" },
  { area: "Front end", items: "TypeScript, JavaScript, Angular, React, Redux, Flutter" },
  { area: "Data", items: "SQL Server, PostgreSQL, SQLite, MongoDB" },
  { area: "Testing", items: "API testing with Postman, debugging, input and output validation" },
  { area: "Tools", items: "Git, GitHub, Docker, Linux, Claude Code" },
  { area: "Languages", items: "Hebrew (native), English (advanced)" },
];
