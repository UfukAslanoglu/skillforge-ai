import type {
  Project,
  Task,
  Habit,
  Note,
  RoadmapMilestone,
  Achievement,
  Skill,
  ActivityEvent,
  ExperienceItem,
} from "@/types";

function daysFromNow(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString();
}

export const seedProjects: Project[] = [
  {
    id: "proj-1",
    name: "AI Resume Builder",
    description: "Generates tailored resumes from a candidate's project history using an LLM pipeline.",
    status: "in-progress",
    priority: "high",
    progress: 68,
    tags: ["AI", "SaaS"],
    techStack: ["React", "TypeScript", "OpenAI API", "Supabase"],
    deadline: daysFromNow(2),
    githubUrl: "https://github.com/example/ai-resume-builder",
    liveUrl: "https://ai-resume-builder.example.com",
    createdAt: daysFromNow(-30),
    updatedAt: daysFromNow(-1),
  },
  {
    id: "proj-2",
    name: "Habit Tracker Mobile App",
    description: "Cross-platform habit tracker with streaks, reminders, and weekly insights.",
    status: "in-progress",
    priority: "medium",
    progress: 42,
    tags: ["Mobile", "Productivity"],
    techStack: ["React Native", "Expo", "Zustand"],
    deadline: daysFromNow(9),
    githubUrl: "https://github.com/example/habit-tracker",
    createdAt: daysFromNow(-18),
    updatedAt: daysFromNow(-2),
  },
  {
    id: "proj-3",
    name: "Personal Portfolio v3",
    description: "Redesigned portfolio site with case studies and a generative art hero.",
    status: "completed",
    priority: "low",
    progress: 100,
    tags: ["Design", "Portfolio"],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    deadline: daysFromNow(-5),
    githubUrl: "https://github.com/example/portfolio-v3",
    liveUrl: "https://portfolio.example.com",
    createdAt: daysFromNow(-60),
    updatedAt: daysFromNow(-5),
  },
  {
    id: "proj-4",
    name: "Realtime Analytics Dashboard",
    description: "Websocket-driven dashboard for tracking product usage metrics in real time.",
    status: "not-started",
    priority: "urgent",
    progress: 0,
    tags: ["Data", "Dashboard"],
    techStack: ["React", "D3.js", "Node.js", "Redis"],
    deadline: daysFromNow(21),
    createdAt: daysFromNow(-3),
    updatedAt: daysFromNow(-3),
  },
];

export const seedTasks: Task[] = [
  { id: "task-1", title: "Wire OpenAI streaming responses", column: "in-progress", priority: "high", dueDate: daysFromNow(1), reminder: true, projectId: "proj-1", createdAt: daysFromNow(-4) },
  { id: "task-2", title: "Design resume PDF export layout", column: "backlog", priority: "medium", dueDate: daysFromNow(4), reminder: false, projectId: "proj-1", createdAt: daysFromNow(-3) },
  { id: "task-3", title: "Fix streak calculation off-by-one bug", column: "review", priority: "urgent", dueDate: daysFromNow(0), reminder: true, projectId: "proj-2", createdAt: daysFromNow(-6) },
  { id: "task-4", title: "Add push notification permissions flow", column: "backlog", priority: "low", dueDate: daysFromNow(7), reminder: false, projectId: "proj-2", createdAt: daysFromNow(-2) },
  { id: "task-5", title: "Write case study for portfolio v3", column: "done", priority: "low", dueDate: daysFromNow(-6), reminder: false, projectId: "proj-3", createdAt: daysFromNow(-10) },
  { id: "task-6", title: "Scaffold websocket event schema", column: "backlog", priority: "high", dueDate: daysFromNow(12), reminder: true, projectId: "proj-4", createdAt: daysFromNow(-1) },
  { id: "task-7", title: "Review PR: auth refactor", column: "review", priority: "medium", dueDate: daysFromNow(2), reminder: false, createdAt: daysFromNow(-2) },
  { id: "task-8", title: "Update weekly learning journal", column: "done", priority: "low", dueDate: daysFromNow(-1), reminder: false, createdAt: daysFromNow(-1) },
];

export const seedHabits: Habit[] = [
  { id: "habit-1", name: "Read for 20 minutes", icon: "BookOpen", color: "primary", targetDays: [0, 1, 2, 3, 4, 5, 6], completions: [daysFromNow(-1), daysFromNow(-2), daysFromNow(-3), daysFromNow(0)], createdAt: daysFromNow(-40) },
  { id: "habit-2", name: "Practice DSA problems", icon: "Code2", color: "accent", targetDays: [1, 2, 3, 4, 5], completions: [daysFromNow(-1), daysFromNow(-4)], createdAt: daysFromNow(-40) },
  { id: "habit-3", name: "No screens after 10pm", icon: "MoonStar", color: "warning", targetDays: [0, 1, 2, 3, 4, 5, 6], completions: [daysFromNow(-2), daysFromNow(-3)], createdAt: daysFromNow(-20) },
  { id: "habit-4", name: "Write in journal", icon: "PenLine", color: "success", targetDays: [0, 3, 6], completions: [daysFromNow(0), daysFromNow(-3)], createdAt: daysFromNow(-15) },
];

export const seedNotes: Note[] = [
  { id: "note-1", title: "React Server Components — key takeaways", content: "RSCs render on the server and stream HTML; they can't use hooks or browser APIs. Pair with Client Components for interactivity at the leaves of the tree.", tags: ["react", "architecture"], pinned: true, createdAt: daysFromNow(-5), updatedAt: daysFromNow(-1) },
  { id: "note-2", title: "Postgres indexing cheat sheet", content: "B-tree for equality/range, GIN for full text + jsonb, partial indexes for filtered hot paths. Always EXPLAIN ANALYZE before adding one.", tags: ["postgres", "database"], pinned: false, createdAt: daysFromNow(-9), updatedAt: daysFromNow(-9) },
  { id: "note-3", title: "System design: rate limiting strategies", content: "Token bucket for bursty traffic, sliding window log for precision, fixed window for simplicity. Redis + Lua scripts keep it atomic.", tags: ["system-design"], pinned: true, createdAt: daysFromNow(-14), updatedAt: daysFromNow(-2) },
];

export const seedRoadmap: RoadmapMilestone[] = [
  {
    id: "ms-1",
    title: "Frontend Foundations",
    description: "HTML, CSS, JavaScript fundamentals and the modern tooling ecosystem.",
    lessons: [
      { id: "l-1", title: "Semantic HTML & accessibility", status: "completed" },
      { id: "l-2", title: "Modern CSS: layout & responsive design", status: "completed" },
      { id: "l-3", title: "JavaScript ES2023 essentials", status: "completed" },
    ],
  },
  {
    id: "ms-2",
    title: "React & Component Architecture",
    description: "Building maintainable UIs with React, hooks, and state management.",
    lessons: [
      { id: "l-4", title: "Components, props & composition", status: "completed" },
      { id: "l-5", title: "Hooks deep dive", status: "in-progress" },
      { id: "l-6", title: "State management patterns", status: "locked" },
    ],
  },
  {
    id: "ms-3",
    title: "Full-Stack & APIs",
    description: "Connecting frontends to real data with REST, GraphQL, and databases.",
    lessons: [
      { id: "l-7", title: "REST API design", status: "locked" },
      { id: "l-8", title: "Authentication & authorization", status: "locked" },
      { id: "l-9", title: "Database modeling with Postgres", status: "locked" },
    ],
  },
  {
    id: "ms-4",
    title: "AI-Assisted Engineering",
    description: "Using LLMs effectively in production applications.",
    lessons: [
      { id: "l-10", title: "Prompt engineering fundamentals", status: "locked" },
      { id: "l-11", title: "RAG pipelines", status: "locked" },
      { id: "l-12", title: "Evaluating model output", status: "locked" },
    ],
  },
];

export const seedSkills: Skill[] = [
  { id: "skill-1", name: "Frontend", category: "engineering", level: 82, maxLevel: 100 },
  { id: "skill-2", name: "Backend", category: "engineering", level: 64, maxLevel: 100 },
  { id: "skill-3", name: "System Design", category: "engineering", level: 55, maxLevel: 100 },
  { id: "skill-4", name: "AI / ML", category: "engineering", level: 47, maxLevel: 100 },
  { id: "skill-5", name: "DevOps", category: "engineering", level: 38, maxLevel: 100 },
  { id: "skill-6", name: "Communication", category: "soft", level: 71, maxLevel: 100 },
];

export const seedAchievements: Achievement[] = [
  { id: "ach-1", title: "Consistency King", description: "Maintained a 14-day learning streak", icon: "Flame", unlockedAt: daysFromNow(-1), rarity: "rare" },
  { id: "ach-2", title: "First Ship", description: "Deployed your first live project", icon: "Rocket", unlockedAt: daysFromNow(-25), rarity: "common" },
  { id: "ach-3", title: "Bug Hunter", description: "Closed 25 tasks marked as bugs", icon: "Bug", unlockedAt: daysFromNow(-10), rarity: "common" },
  { id: "ach-4", title: "Deep Work", description: "Logged 100 hours of focused study", icon: "Brain", unlockedAt: null, rarity: "epic" },
  { id: "ach-5", title: "Polyglot", description: "Completed roadmaps in 3 different stacks", icon: "Globe", unlockedAt: null, rarity: "legendary" },
];

export const seedActivity: ActivityEvent[] = [
  { id: "act-1", type: "task", message: "Completed \"Update weekly learning journal\"", timestamp: daysFromNow(-1) },
  { id: "act-2", type: "xp", message: "Earned 120 XP for a 3-task streak", timestamp: daysFromNow(-1) },
  { id: "act-3", type: "achievement", message: "Unlocked \"Consistency King\"", timestamp: daysFromNow(-1) },
  { id: "act-4", type: "project", message: "Pushed 4 commits to AI Resume Builder", timestamp: daysFromNow(-2) },
  { id: "act-5", type: "habit", message: "Completed \"No screens after 10pm\" 3 days in a row", timestamp: daysFromNow(-2) },
  { id: "act-6", type: "note", message: "Added note \"System design: rate limiting strategies\"", timestamp: daysFromNow(-3) },
];

export const seedExperience: ExperienceItem[] = [
  { id: "exp-1", role: "Full-Stack Developer", organization: "Freelance", startDate: daysFromNow(-365), endDate: null, description: "Building web apps for early-stage startups across fintech and edtech." },
  { id: "exp-2", role: "Frontend Engineer Intern", organization: "TechNova", startDate: daysFromNow(-720), endDate: daysFromNow(-400), description: "Shipped a component library adopted across 6 product teams." },
];

export const weeklyActivitySeed = [
  { day: "Mon", minutes: 45, tasksCompleted: 3 },
  { day: "Tue", minutes: 70, tasksCompleted: 5 },
  { day: "Wed", minutes: 30, tasksCompleted: 2 },
  { day: "Thu", minutes: 90, tasksCompleted: 6 },
  { day: "Fri", minutes: 60, tasksCompleted: 4 },
  { day: "Sat", minutes: 20, tasksCompleted: 1 },
  { day: "Sun", minutes: 50, tasksCompleted: 3 },
];
