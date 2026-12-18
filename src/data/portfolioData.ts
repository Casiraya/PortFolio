export type ProjectCategory = "web" | "mobile" | "ai";

export interface ProjectItem {
  id: string;
  title: string;
  mockup: string;
  badge: string;
  categories: ProjectCategory[];
  variant: number;
  description: string;
  tags: string[];
  url: string;
}

export interface ReportItem {
  id: string;
  date: string;
  title: string;
  tags: string[];
  body: string;
}

export const PROJECTS_STORAGE_KEY = "kevin_portfolio_projects_v2";
export const REPORTS_STORAGE_KEY = "kevin_portfolio_reports_v1";

export const PREVIEW_GRADIENTS = [
  "from-violet-100/85 via-purple-200/75 to-violet-300/65",
  "from-purple-100/85 via-fuchsia-100/80 to-purple-300/65",
  "from-indigo-100/85 via-violet-100/80 to-purple-200/75",
  "from-violet-50/85 via-violet-200/75 to-purple-300/55",
  "from-fuchsia-50/85 via-purple-200/65 to-violet-300/65",
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-vika",
    title: "Vika de Luxe",
    mockup: "Vika.",
    badge: "Full-Stack Web",
    categories: ["web"],
    variant: 0,
    description:
      "A full-stack salon reservation and management system featuring dynamic service booking, user authentication, and administrative database controls.",
    tags: ["PHP", "MySQL", "CSS Grid"],
    url: "https://github.com/Casiraya/Salon_reserve_system_final",
  },
  {
    id: "proj-cookbook",
    title: "CookBook++",
    mockup: "Cook++",
    badge: "Native Mobile",
    categories: ["mobile"],
    variant: 1,
    description:
      "A native mobile application for discovering and sharing recipes, built with modern Android UI components and secure navigation logic.",
    tags: ["Kotlin", "Android Studio", "XML"],
    url: "https://github.com/Casiraya/CookBook-",
  },
  {
    id: "proj-ai-predictor",
    title: "Academic AI Predictor",
    mockup: "AI.ML",
    badge: "AI / NLP Engine",
    categories: ["ai", "web"],
    variant: 2,
    description:
      "A web-based tool utilizing a trained machine learning NLP model to analyze form data and predict student academic pass/fail metrics.",
    tags: ["Python", "Django", "NLP", "Pandas"],
    url: "https://github.com/Casiraya/AI-Performance-Predictor",
  },
  {
    id: "proj-internship-tracker",
    title: "Internship Tracker",
    mockup: "Track.",
    badge: "Web Dashboard",
    categories: ["web"],
    variant: 3,
    description:
      "A centralized dashboard designed to track internship applications, interview stages, and response deadlines with organized status visualizations.",
    tags: ["JavaScript", "Node.js", "NoSQL"],
    url: "https://github.com/Casiraya/InternshipTracker",
  },
  {
    id: "proj-student-info-system",
    title: "Student Information System",
    mockup: "SIS.",
    badge: "Full-Stack Web",
    categories: ["web"],
    variant: 0,
    description:
      "A comprehensive student information management system for organizing student records, enrollment workflows, and academic data with structured database controls.",
    tags: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    url: "https://github.com/Casiraya/Student-Information-System",
  },
  {
    id: "proj-pokidex",
    title: "Pokidex",
    mockup: "Poki.",
    badge: "REST API App",
    categories: ["web"],
    variant: 4,
    description:
      "An interactive web application that dynamically fetches and displays character data, statistics, and abilities using an external REST API.",
    tags: ["JavaScript", "REST API", "HTML/CSS"],
    url: "https://github.com/Casiraya/Casiraya-Pokidex",
  },
];

export const DEFAULT_REPORTS: ReportItem[] = [
  {
    id: "rep-week-2",
    date: "MAY 4, 2026",
    title: "Week 2: SMTP Integration, Dynamic DOM Manipulation & Mobile Optimization",
    tags: ["PHPMailer / SMTP", "JavaScript", "Responsive UI"],
    body: `// System Overview & Security
This week, my focus shifted toward enhancing system security and improving the user experience. A major milestone was transitioning the signup process from local simulation to a live, 6-digit OTP (One-Time Password) email verification system sent directly to user inboxes.

Alongside backend security, I achieved 100% mobile responsiveness for the Landing Page and Signup/Login portals by implementing flexible grid layouts and CSS Media Queries.

// The Challenge: Secure SMTP on Localhost
During the email integration, I encountered a persistent "Could Not Authenticate" error when attempting to fire emails from my local XAMPP server using Gmail's SMTP servers. Because of Google's strict security standards, standard login attempts were actively rejected.

I resolved this server configuration issue by enabling the OpenSSL extension within my \`php.ini\` environment and generating a dedicated Google **App Password**. This allowed the PHPMailer library to bypass standard authentication blocks and transmit securely.

// Dynamic UX & Task Builders
On the frontend, I overhauled the Task Management module. I engineered a "Step-by-Step" dynamic instruction builder that utilizes JavaScript to let administrators add, edit, or delete individual sub-tasks without requiring a page reload. On the intern side, I built an interactive checklist that provides immediate visual feedback and utilizes \`LocalStorage\` for data persistence.

I also solved a layout bug where standard success messages were pushing the dashboard layout out of alignment. I redesigned the notification system into a custom, AJAX-driven floating Modal Overlay with smooth entry animations to keep the core UI intact.

// Next Directives
For Week 3, I am planning to carry these mobile-responsive updates into the main Intern Dashboard and Daily Journal views. I will also be building out a secure "Forgot Password" routing workflow utilizing the new SMTP infrastructure and performing a security audit on the system's file upload directories.`,
  },
  {
    id: "rep-week-1",
    date: "APRIL 27, 2026",
    title: "Week 1: Architecting the Admin Portal & Just-In-Time Provisioning",
    tags: ["PHP MVC", "MySQL", "System Architecture"],
    body: `// System Overview
This week, my principal assignment was to architect and build the complete Administrative Portal for the Internship Tracker system. My role involved writing the backend logic in PHP/MySQL and designing the responsive split-screen UI using modern CSS Grid.

By the end of the week, I achieved 85% completion of the core MVP, deploying modules for live attendance tracking, dynamic KPI scoring, task assignments, and a daily journal review interface.

// The Challenge: Tracking Absences without Cron Jobs
One of the most significant architectural hurdles was figuring out how to accurately track intern absences. The database only records when an intern clocks in, not when they fail to show up. Since our server environment does not rely on automated background tasks (like Cron jobs), I had to engineer a creative workaround.

I resolved this by engineering a **"Just-In-Time" (JIT) script** named \`AbsenceChecker.php\`. Now, whenever the Admin logs into the dashboard, the script silently executes in the background. It cross-references the previous day's schedules against the attendance logs using nested subqueries. If an intern was scheduled but missed their shift, it automatically writes a permanent record to a new Absences table. This complex SQL logic solved the problem dynamically without adding continuous server overhead.

// Database Optimization
To handle bulk assignments, I implemented optimized SQL operations using \`INSERT ... ON DUPLICATE KEY UPDATE\`. This allows the supervisor to assign weekly shifts to all registered interns simultaneously without locking the database.

// Next Directives
Moving into Week 2, my focus shifts to comprehensive end-to-end testing of both the Intern and Admin portals to eliminate edge-case bugs during the clock-in workflows. I will also be refining mobile responsiveness for the data tables and preparing the codebase for a live supervisor code review.`,
  },
];

export function safeUrl(url: string): string {
  const trimmed = String(url || "").trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "https://github.com/Casiraya";
}

export function estimateReadTime(text: string): string {
  const words = String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 180));
  return `${mins} min read`;
}
