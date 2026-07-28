export type Priority = "low" | "medium" | "high" | "urgent";
export type Status = "not-started" | "in-progress" | "completed" | "blocked" | "archived";
export type Theme = "light" | "dark" | "system";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  title?: string;
  location?: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  joinedAt: string;
  skills: string[];
  languages: string[];
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: "github" | "linkedin" | "twitter" | "website" | "dribbble" | "youtube";
  url: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  maxLevel: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export interface NavItem {
  labelKey: "dashboard" | "planner" | "roadmap" | "projects" | "tasks" | "habits" | "calendar" | "notes" | "portfolio" | "profile" | "settings";
  href: string;
  icon: string;
  badge?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: Status;
  priority: Priority;
  progress: number;
  tags: string[];
  techStack: string[];
  deadline: string | null;
  githubUrl?: string;
  liveUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskColumn = "backlog" | "in-progress" | "review" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  column: TaskColumn;
  priority: Priority;
  dueDate: string | null;
  reminder: boolean;
  projectId?: string;
  createdAt: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  targetDays: number[];
  completions: string[];
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RoadmapLesson {
  id: string;
  title: string;
  status: "completed" | "in-progress" | "locked";
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  lessons: RoadmapLesson[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

export interface ActivityEvent {
  id: string;
  type: "task" | "project" | "habit" | "note" | "achievement" | "xp";
  message: string;
  timestamp: string;
}
