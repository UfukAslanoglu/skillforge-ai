import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

export function MiniCalendarWidget() {
  const { items: projects } = useProjects();
  const { items: tasks } = useTasks();
  const { t, locale } = useLanguage();
  const intlLocale = locale === "tr" ? "tr-TR" : "en-US";

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const markedDays = new Set<number>();
  [...projects.map((p) => p.deadline), ...tasks.map((t) => t.dueDate)]
    .filter(Boolean)
    .forEach((iso) => {
      const d = new Date(iso as string);
      if (d.getFullYear() === year && d.getMonth() === month) markedDays.add(d.getDate());
    });

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.45 }}>
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="capitalize">{today.toLocaleDateString(intlLocale, { month: "long", year: "numeric" })}</CardTitle>
          <Link to="/calendar" className="text-xs font-medium text-primary hover:underline">
            {t.common.open}
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-muted-foreground">
            {Array.from({ length: 7 }, (_, i) => {
              const day = new Date(2024, 0, 7 + i);
              return (
                <span key={i} className="capitalize">
                  {day.toLocaleDateString(intlLocale, { weekday: "narrow" })}
                </span>
              );
            })}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((day, index) => (
              <div
                key={index}
                className={cn(
                  "relative flex h-8 items-center justify-center rounded-lg text-xs",
                  day === today.getDate() ? "bg-primary text-primary-foreground font-medium" : "text-foreground/80"
                )}
              >
                {day}
                {day && markedDays.has(day) && day !== today.getDate() && (
                  <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-accent-500" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
