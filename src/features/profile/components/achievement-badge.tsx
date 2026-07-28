import { motion } from "framer-motion";
import { Award, Bug, Brain, Flame, Globe, Rocket, type LucideIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";
import type { Achievement } from "@/types";

const ICONS: Record<string, LucideIcon> = { Flame, Rocket, Bug, Brain, Globe, Award };

const rarityStyles: Record<Achievement["rarity"], string> = {
  common: "from-zinc-400 to-zinc-500",
  rare: "from-primary-500 to-primary-600",
  epic: "from-accent-500 to-primary-500",
  legendary: "from-warning-500 to-danger-500",
};

export function AchievementBadge({ achievement, delay = 0 }: { achievement: Achievement; delay?: number }) {
  const { t } = useLanguage();
  const IconComponent = ICONS[achievement.icon] ?? Award;
  const locked = !achievement.unlockedAt;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay }}
          className="flex flex-col items-center gap-2"
        >
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[var(--shadow-premium-sm)]",
              rarityStyles[achievement.rarity],
              locked && "grayscale opacity-40"
            )}
          >
            <IconComponent className="h-6 w-6" />
          </div>
          <span className="max-w-16 truncate text-center text-[11px] font-medium text-muted-foreground">
            {achievement.title}
          </span>
        </motion.div>
      </TooltipTrigger>
      <TooltipContent>
        <p className="font-medium">{achievement.title}</p>
        <p className="text-muted-foreground">{achievement.description}</p>
        {locked && <p className="mt-0.5 text-muted-foreground">{t.profile.notUnlockedYet}</p>}
      </TooltipContent>
    </Tooltip>
  );
}
