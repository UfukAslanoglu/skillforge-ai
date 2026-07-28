import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  trendDirection?: "up" | "down" | "neutral";
  iconClassName?: string;
  delay?: number;
}

export function StatCard({ label, value, icon: IconComponent, trend, trendDirection = "neutral", iconClassName, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
    >
      <Card className="relative overflow-hidden p-5 hover:shadow-[var(--shadow-premium-md)] transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1.5 text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary", iconClassName)}>
            <IconComponent className="h-5 w-5" />
          </div>
        </div>
        {trend && (
          <p
            className={cn(
              "mt-3 text-xs font-medium",
              trendDirection === "up" && "text-success-600 dark:text-success-500",
              trendDirection === "down" && "text-danger-600 dark:text-danger-500",
              trendDirection === "neutral" && "text-muted-foreground"
            )}
          >
            {trend}
          </p>
        )}
      </Card>
    </motion.div>
  );
}
