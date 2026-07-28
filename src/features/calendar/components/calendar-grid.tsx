import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { eventsOnDate, isSameDate, type CalendarEvent } from "@/features/calendar/utils";
import { useLanguage } from "@/hooks/use-language";
import { formatTemplate, toIntlLocale } from "@/lib/i18n";

// Sun 2023-01-01 .. Sat 2023-01-07 — a known Sun-first week used purely as a
// reference to generate locale-correct short weekday labels.
const REFERENCE_WEEK = [1, 2, 3, 4, 5, 6, 7].map((day) => new Date(2023, 0, day));

interface CalendarGridProps {
  cells: (Date | null)[];
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onAddTask?: (date: Date) => void;
}

export function CalendarGrid({ cells, events, selectedDate, onSelectDate, onAddTask }: CalendarGridProps) {
  const { t, locale } = useLanguage();
  const intlLocale = toIntlLocale(locale);
  const weekdayFormatter = new Intl.DateTimeFormat(intlLocale, { weekday: "short" });
  const weekdays = REFERENCE_WEEK.map((date) => weekdayFormatter.format(date));
  const today = new Date();

  return (
    <div>
      <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-muted-foreground">
        {weekdays.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2">
        {cells.map((date, index) => {
          if (!date) return <div key={index} />;
          const dayEvents = eventsOnDate(events, date);
          const isToday = isSameDate(date, today);
          const isSelected = isSameDate(date, selectedDate);

          return (
            <motion.div
              key={date.toISOString()}
              role="button"
              tabIndex={0}
              onClick={() => onSelectDate(date)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onSelectDate(date);
              }}
              whileHover={{ y: -2 }}
              className={cn(
                "group relative flex h-20 cursor-pointer flex-col items-start gap-1 rounded-xl border p-2 text-left transition-colors sm:h-24",
                isSelected ? "border-primary bg-primary/10" : "border-border hover:bg-accent-surface",
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs",
                  isToday && "bg-primary text-primary-foreground font-semibold"
                )}
              >
                {date.getDate()}
              </span>
              {onAddTask && (
                <button
                  type="button"
                  aria-label={t.calendar.addTaskForDay}
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddTask(date);
                  }}
                  className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-muted-foreground opacity-0 transition-opacity hover:bg-primary hover:text-primary-foreground group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <Plus className="h-3 w-3" />
                </button>
              )}
              <div className="flex flex-1 flex-col gap-0.5 overflow-hidden">
                {dayEvents.slice(0, 2).map((event) => (
                  <span
                    key={event.id}
                    className={cn(
                      "truncate rounded px-1 py-0.5 text-[10px] font-medium",
                      event.kind === "task" ? "bg-accent-500/15 text-accent-700 dark:text-accent-400" : "bg-primary/15 text-primary"
                    )}
                  >
                    {event.title}
                  </span>
                ))}
                {dayEvents.length > 2 && <span className="text-[10px] text-muted-foreground">{formatTemplate(t.calendar.moreCount, { count: dayEvents.length - 2 })}</span>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
