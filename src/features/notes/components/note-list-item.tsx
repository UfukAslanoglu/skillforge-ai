import { motion } from "framer-motion";
import { Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import { formatTemplate, toIntlRelativeLocale } from "@/lib/i18n";
import type { Note } from "@/types";

interface NoteListItemProps {
  note: Note;
  active: boolean;
  onClick: () => void;
}

export function NoteListItem({ note, active, onClick }: NoteListItemProps) {
  const { t, locale } = useLanguage();
  return (
    <motion.button
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClick}
      className={cn(
        "flex w-full flex-col gap-1 rounded-xl px-3 py-2.5 text-left transition-colors",
        active ? "bg-primary/10" : "hover:bg-accent-surface"
      )}
    >
      <div className="flex items-center gap-1.5">
        {note.pinned && <Pin className="h-3 w-3 shrink-0 fill-current text-primary" />}
        <p className="truncate text-sm font-medium">{note.title || t.notes.untitled}</p>
      </div>
      <p className="line-clamp-1 text-xs text-muted-foreground">{note.content || t.notes.noContent}</p>
      <p className="text-[11px] text-muted-foreground/70">{formatTemplate(t.notes.lastEdited, { time: formatRelativeTime(note.updatedAt, toIntlRelativeLocale(locale)) })}</p>
    </motion.button>
  );
}
