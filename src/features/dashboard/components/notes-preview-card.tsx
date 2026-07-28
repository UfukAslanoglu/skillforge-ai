import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { NotebookPen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useNotes } from "@/features/notes/hooks/use-notes";
import { formatRelativeTime } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import { toIntlRelativeLocale } from "@/lib/i18n";

export function NotesPreviewCard() {
  const { items, isLoading } = useNotes();
  const { t, locale } = useLanguage();
  const recent = [...items]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3);

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.35 }}>
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>{t.dashboard.recentNotes}</CardTitle>
          <Link to="/notes" className="text-xs font-medium text-primary hover:underline">
            {t.common.viewAll}
          </Link>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && items.length === 0 ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <EmptyState icon={NotebookPen} title={t.dashboard.noNotes} description={t.dashboard.noNotesDesc} />
          ) : (
            recent.map((note) => (
              <div key={note.id} className="rounded-lg px-2 py-1.5">
                <p className="truncate text-sm font-medium">{note.title}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{note.content}</p>
                <p className="mt-1 text-[11px] text-muted-foreground/70">{formatRelativeTime(note.updatedAt, toIntlRelativeLocale(locale))}</p>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
