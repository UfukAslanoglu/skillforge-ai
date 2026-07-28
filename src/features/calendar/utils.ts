export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  kind: "task" | "project";
}

export function getMonthGrid(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function isSameDate(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}

export function eventsOnDate(events: CalendarEvent[], date: Date): CalendarEvent[] {
  return events.filter((event) => isSameDate(new Date(event.date), date));
}
