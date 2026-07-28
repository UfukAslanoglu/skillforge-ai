import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, FolderKanban, ListChecks, Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { CalendarGrid } from "@/features/calendar/components/calendar-grid";
import { TaskFormDialog } from "@/features/tasks/components/task-form-dialog";
import { eventsOnDate, getMonthGrid, type CalendarEvent } from "@/features/calendar/utils";
import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { formatDate } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import { toIntlLocale } from "@/lib/i18n";
import type { TaskFormValues } from "@/features/tasks/schemas";

export function CalendarPage() {
  const { items: tasks } = useTasks();
  const { items: projects } = useProjects();
  const { t, locale } = useLanguage();
  const intlLocale = toIntlLocale(locale);
  const [cursor, setCursor] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addDialogDate, setAddDialogDate] = useState(new Date());
  const { add: addTask } = useTasks();

  const events: CalendarEvent[] = useMemo(() => {
    const taskEvents: CalendarEvent[] = tasks
      .filter((t) => t.dueDate)
      .map((t) => ({ id: `task-${t.id}`, title: t.title, date: t.dueDate as string, kind: "task" as const }));
    const projectEvents: CalendarEvent[] = projects
      .filter((p) => p.deadline)
      .map((p) => ({ id: `project-${p.id}`, title: p.name, date: p.deadline as string, kind: "project" as const }));
    return [...taskEvents, ...projectEvents];
  }, [tasks, projects]);

  const cells = getMonthGrid(cursor.getFullYear(), cursor.getMonth());
  const dayEvents = eventsOnDate(events, selectedDate);

  const changeMonth = (delta: number) => {
    setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1));
  };

  const openAddTask = (date: Date) => {
    setAddDialogDate(date);
    setAddDialogOpen(true);
  };

  const handleAddTask = (values: TaskFormValues) => {
    addTask({
      id: crypto.randomUUID(),
      title: values.title,
      description: values.description,
      column: "backlog",
      priority: values.priority,
      dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : null,
      reminder: Boolean(values.reminder),
      createdAt: new Date().toISOString(),
    });
    toast.success(t.tasks.newTask);
  };

  const toDateInputValue = (date: Date) => {
    const offset = date.getTimezoneOffset();
    return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
  };

  return (
    <div>
      <PageHeader
        title={t.calendar.title}
        description={t.calendar.subtitle}
        actions={
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon-sm" onClick={() => changeMonth(-1)}><ChevronLeft className="h-4 w-4" /></Button>
            <span className="w-36 text-center text-sm font-medium">
              <span className="capitalize">{cursor.toLocaleDateString(intlLocale, { month: "long", year: "numeric" })}</span>
            </span>
            <Button variant="outline" size="icon-sm" onClick={() => changeMonth(1)}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
        <Card className="p-4">
          <CalendarGrid cells={cells} events={events} selectedDate={selectedDate} onSelectDate={setSelectedDate} onAddTask={openAddTask} />
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="capitalize">{formatDate(selectedDate, { weekday: "long", month: "long", day: "numeric" }, intlLocale)}</CardTitle>
            <Button variant="outline" size="icon-sm" onClick={() => openAddTask(selectedDate)}>
              <Plus className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {dayEvents.length === 0 ? (
              <EmptyState icon={ListChecks} title={t.calendar.nothingScheduled} description={t.calendar.nothingScheduledDesc} />
            ) : (
              dayEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2">
                  {event.kind === "task" ? <ListChecks className="h-4 w-4 text-accent-500" /> : <FolderKanban className="h-4 w-4 text-primary" />}
                  <span className="truncate text-sm">{event.title}</span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <TaskFormDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onSubmit={handleAddTask}
        initialDueDate={toDateInputValue(addDialogDate)}
      />
    </div>
  );
}
