import {
  LayoutDashboard,
  Map,
  FolderKanban,
  ListChecks,
  Flame,
  Calendar,
  NotebookPen,
  Briefcase,
  UserCircle,
  Settings,
  BookOpen,
  Code2,
  MoonStar,
  PenLine,
  Dumbbell,
  Droplet,
  Music,
  Palette,
  Brain,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Map,
  FolderKanban,
  ListChecks,
  Flame,
  Calendar,
  NotebookPen,
  Briefcase,
  UserCircle,
  Settings,
  BookOpen,
  Code2,
  MoonStar,
  PenLine,
  Dumbbell,
  Droplet,
  Music,
  Palette,
  Brain,
  Sparkles,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = ICON_MAP[name] ?? LayoutDashboard;
  return <Component className={className} />;
}

export const HABIT_ICON_OPTIONS = ["BookOpen", "Code2", "MoonStar", "PenLine", "Dumbbell", "Droplet", "Music", "Palette", "Brain", "Flame"];
