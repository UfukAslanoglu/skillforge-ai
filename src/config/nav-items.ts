import type { NavItem } from "@/types";

export const primaryNavItems: NavItem[] = [
  { labelKey: "dashboard", href: "/", icon: "LayoutDashboard" },
  { labelKey: "planner", href: "/planner", icon: "Sparkles" },
  { labelKey: "roadmap", href: "/roadmap", icon: "Map" },
  { labelKey: "projects", href: "/projects", icon: "FolderKanban" },
  { labelKey: "tasks", href: "/tasks", icon: "ListChecks" },
  { labelKey: "habits", href: "/habits", icon: "Flame" },
  { labelKey: "calendar", href: "/calendar", icon: "Calendar" },
  { labelKey: "notes", href: "/notes", icon: "NotebookPen" },
  { labelKey: "portfolio", href: "/portfolio", icon: "Briefcase" },
];

export const secondaryNavItems: NavItem[] = [
  { labelKey: "profile", href: "/profile", icon: "UserCircle" },
  { labelKey: "settings", href: "/settings", icon: "Settings" },
];
