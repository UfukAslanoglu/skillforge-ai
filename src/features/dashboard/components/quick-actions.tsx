import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FolderPlus, ListPlus, NotebookPen, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";

const actions = [
  { key: "quickNewProject" as const, href: "/projects", icon: FolderPlus },
  { key: "quickNewTask" as const, href: "/tasks", icon: ListPlus },
  { key: "quickNewNote" as const, href: "/notes", icon: NotebookPen },
  { key: "quickAskAi" as const, href: "/planner", icon: Sparkles },
];

export function QuickActions() {
  const { t } = useLanguage();

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.05 }}>
      <Card className="p-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {actions.map((action) => (
            <Link
              key={action.key}
              to={action.href}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-transparent px-3 py-4 text-center text-xs font-medium text-muted-foreground transition-all hover:border-border hover:bg-accent-surface hover:text-accent-surface-foreground"
            >
              <action.icon className="h-5 w-5 text-primary" />
              {t.dashboard[action.key]}
            </Link>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
