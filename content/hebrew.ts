// The Hebrew text a visitor sees when their browser translates the site to Hebrew.
// The key is the exact English text on the site. When you change an English text, change its key here too.
// Text that is not listed (for example technology names) stays in English.

export const hebrew: Record<string, string> = {
  // Frame and headings
  "Rivka Hansave": "רבקה הנסב",
  "Skip to content": "דילוג לתוכן",
  Experience: "ניסיון",
  Projects: "פרויקטים",
  Education: "השכלה",
  Skills: "כישורים",
  Contact: "יצירת קשר",
  "Built with Next.js, TypeScript and Tailwind CSS.": "האתר נבנה עם Next.js, TypeScript ו-Tailwind CSS.",

  // Opening
  "I build web systems from the database to the screen.": "אני בונה מערכות אינטרנט, ממסד הנתונים ועד המסך.",
  "I'm Rivka Hansave, a software developer. I work mainly with C#, ASP.NET Core and SQL Server, with React and Angular on the front end.":
    "אני רבקה הנסב, מפתחת תוכנה. אני עובדת בעיקר עם C#, ASP.NET Core ו-SQL Server, ובצד הלקוח עם React ו-Angular.",
  "In 2026 I was the sole developer of an AI chat app that runs on the user's own device. Before that I developed back-end features for Atomo, an online learning platform.":
    "בשנת 2026 הייתי המפתחת היחידה של אפליקציית צ'אט עם בינה מלאכותית, שפועלת על המכשיר של המשתמש. לפני כן פיתחתי יכולות בצד השרת של Atomo, פלטפורמה ללמידה מקוונת.",

  // Experience
  "AI Engineer / Mobile Developer": "מהנדסת AI / מפתחת מובייל",
  "Sole developer of a cross-platform chat app, from specification to implementation.":
    "מפתחת יחידה של אפליקציית צ'אט לכמה מערכות הפעלה, משלב האפיון ועד המימוש.",
  "Runs a language model on the device itself, with a safety layer that checks its answers.":
    "מודל השפה רץ על המכשיר עצמו, עם שכבת בטיחות שבודקת את התשובות שלו.",
  "One codebase for Android, Windows, macOS and Linux.": "בסיס קוד אחד ל-Android, Windows, macOS ו-Linux.",
  "Software Developer": "מפתחת תוכנה",
  "Developed REST APIs in Node.js for the Atomo digital learning platform.":
    "פיתוח REST APIs ב-Node.js עבור Atomo, פלטפורמה ללמידה דיגיטלית.",
  "Built authorization and analytics for learning progress and usage data.":
    "בניית הרשאות וניתוח נתונים על התקדמות בלמידה ועל השימוש במערכת.",
  "Tested the APIs with Postman, then located and fixed the bugs.": "בדיקת ה-APIs עם Postman, איתור באגים ותיקונם.",
  "See what I built: On-device AI chat": "מה בניתי: צ'אט AI שפועל על המכשיר",
  "See what I built: Atomo": "מה בניתי: Atomo",

  // Education and skills
  "Software Engineering Studies, Mahat": 'לימודי הנדסת תוכנה, מה"ט',
  "High School Diploma Equivalent": "שווה ערך לתעודת בגרות",
  "Saled Institute. Five units in Mathematics and English": "מכון סאלד. חמש יחידות במתמטיקה ובאנגלית",
  "Back end": "צד שרת",
  "Front end": "צד לקוח",
  Data: "נתונים",
  Testing: "בדיקות",
  Tools: "כלים",
  Languages: "שפות",
  "API testing with Postman, debugging, input and output validation":
    "בדיקות API עם Postman, ניפוי באגים, אימות קלט ופלט",
  "Hebrew (native), English (advanced)": "עברית (שפת אם), אנגלית (רמה גבוהה)",

  // Contact
  "Hiring a developer? Write to me.": "מחפשים מפתחת? כתבו לי.",
  "Tell me about the role or the project, and I will get back to you by email.":
    "ספרו לי על התפקיד או על הפרויקט, ואחזור אליכם במייל.",
  "Open my CV": "לקורות החיים שלי",

  // Project pages
  "What I built": "מה בניתי",
  "The platform": "הפלטפורמה",
  "Built with": "נבנה עם",
  "More from my experience:": "עוד מהניסיון שלי:",
  "Next project:": "הפרויקט הבא:",
  "This page doesn't exist": "העמוד הזה לא קיים",
  "Back to the home page": "חזרה לעמוד הבית",

  // Atomo
  "Soft Techpro, back-end developer": "Soft Techpro, מפתחת צד שרת",
  "An online learning platform with courses, users and interactive lessons. I developed features of its back end in Node.js, TypeScript and MongoDB.":
    "פלטפורמה ללמידה מקוונת עם קורסים, משתמשים ושיעורים אינטראקטיביים. פיתחתי יכולות בצד השרת שלה, ב-Node.js, TypeScript ו-MongoDB.",
  "Atomo's public website. My part was in the back end, not in the design of these pages.":
    "האתר הציבורי של Atomo. החלק שלי היה בצד השרת, ולא בעיצוב העמודים האלה.",
  "Course search": "חיפוש קורסים",
  "Search with filters and pagination.": "חיפוש עם סינון וחלוקה לעמודים.",
  "Live lessons": "שיעורים חיים",
  "Scheduling with a date, lecturer and Zoom link, and registration for students.":
    "קביעת שיעור עם תאריך, מרצה וקישור ל-Zoom, והרשמה של תלמידים.",
  Subscriptions: "מנויים",
  "Create, update, extend and cancel a subscription.": "יצירה, עדכון, הארכה וביטול של מנוי.",
  "Scores and badges": "ניקוד ותגים",
  "Points, badges and milestones that follow a student's progress.":
    "נקודות, תגים ואבני דרך לפי ההתקדמות של התלמיד.",
  "Access by role": "הרשאות לפי תפקיד",
  "The user model, and middleware that checks what each role may do.":
    "מודל המשתמש, ושכבת ביניים (middleware) שבודקת מה מותר לכל תפקיד.",
  "Password reset": "איפוס סיסמה",
  "A reset flow with a token sent by email.": "תהליך איפוס עם קוד זמני שנשלח במייל.",
  "Student tools": "כלים לתלמידים",
  "Favorites, notes, comments, feedback and viewing history.": "מועדפים, הערות, תגובות, משוב והיסטוריית צפייה.",
  "Three languages": "שלוש שפות",
  "A translation API for Hebrew, English and French.": "API לתרגום לעברית, לאנגלית ולצרפתית.",

  // Gym queue management
  "Gym queue management": "ניהול תורים לחדר כושר",
  "Full-stack project": "פרויקט Full-Stack",
  "A client-server system for a gym: scheduling, queue handling, and different permissions for each role.":
    "מערכת שרת-לקוח לחדר כושר: קביעת זמנים, ניהול תורים והרשאות שונות לכל תפקיד.",
  "The whole system": "המערכת כולה",
  "Designed and built both sides, from the React interface to the database.":
    "תכנון ובנייה של שני הצדדים, מהממשק ב-React ועד מסד הנתונים.",
  "The back end": "צד השרת",
  "Developed the C# and ASP.NET Core server on top of SQL Server.": "פיתוח השרת ב-C# ו-ASP.NET Core מעל SQL Server.",
  "Each user can only reach the actions their role allows.": "כל משתמש יכול לבצע רק את הפעולות שהתפקיד שלו מאפשר.",
  "Secure communication": "תקשורת מאובטחת",
  "Protected the traffic between the front end and the server.": "הגנה על התעבורה בין צד הלקוח לשרת.",

  // On-device AI chat
  "On-device AI chat": "צ'אט AI שפועל על המכשיר",
  "StartupAI, sole developer": "StartupAI, מפתחת יחידה",
  "A chat app whose language model runs on the user's own device, so conversations never go through a network.":
    "אפליקציית צ'אט שמודל השפה שלה רץ על המכשיר של המשתמש, כך שהשיחות לא עוברות ברשת.",
  "An example conversation, drawn in the app's design.": "שיחה לדוגמה, מצוירת בעיצוב של האפליקציה.",
  Chat: "צ'אט",
  "User:": "משתמש:",
  "App:": "אפליקציה:",
  "Write here…": "כתבו כאן…",
  "I have an exam tomorrow and I feel stressed.": "יש לי מבחן מחר ואני בלחץ.",
  "That sounds hard. What worries you most about it?": "נשמע לא קל. מה הכי מדאיג אותך?",
  "That I will forget everything.": "שאשכח הכול.",
  "Try writing down the three main topics, and explain each one out loud. Then take a short break.":
    "אפשר לכתוב את שלושת הנושאים העיקריים, ולהסביר כל אחד מהם בקול. אחר כך לעשות הפסקה קצרה.",
  "Good idea, thank you.": "רעיון טוב, תודה.",
  "A local model": "מודל מקומי",
  "Integrated a quantized model through llama.cpp, behind an engine that can be swapped.":
    "שילוב מודל מכווץ (quantized) דרך llama.cpp, מאחורי מנוע שאפשר להחליף.",
  "A safety layer": "שכבת בטיחות",
  "Fixed rules validate and filter every model response.": "כללים קבועים בודקים ומסננים כל תשובה של המודל.",
  "Encrypted storage": "אחסון מוצפן",
  "Chats are kept in an encrypted SQLite database on the device.": "השיחות נשמרות במסד נתונים מוצפן של SQLite על המכשיר.",
  "Four platforms": "ארבע מערכות הפעלה",
  "One codebase for Android, Windows, macOS and Linux, in Hebrew and English.":
    "בסיס קוד אחד ל-Android, Windows, macOS ו-Linux, בעברית ובאנגלית.",

  // Course management
  "Course management system": "מערכת לניהול קורסים",
  "Back-end developer, short-term projects": "מפתחת צד שרת, פרויקטים קצרים",
  "New back-end features for a software company's existing course system, across old and new .NET.":
    "יכולות חדשות בצד השרת למערכת קורסים קיימת של חברת תוכנה, ב-\u200e.NET ישן וחדש.",
  "Work in legacy code": "עבודה עם קוד קיים",
  "Learned an existing MVC system quickly and extended it.": "למידה מהירה של מערכת MVC קיימת והרחבה שלה.",
  "New services": "שירותים חדשים",
  "Implemented new services in .NET Core Web API.": "ב-\u200e.NET Core Web API פיתחתי שירותים חדשים.",
  "On time": "עמידה בזמנים",
  "Delivered accurately under tight deadlines.": "עבודה מדויקת בלוחות זמנים צפופים.",
};
