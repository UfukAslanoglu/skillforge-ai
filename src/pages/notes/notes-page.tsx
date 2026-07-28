import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { NotebookPen, Pin, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NoteListItem } from "@/features/notes/components/note-list-item";
import { useNotes } from "@/features/notes/hooks/use-notes";
import { formatRelativeTime } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import { formatTemplate, toIntlRelativeLocale } from "@/lib/i18n";
import type { Note } from "@/types";

export function NotesPage() {
  const { items, isLoading, add, update, remove } = useNotes();
  const { t, locale } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(items[0]?.id ?? null);

  const filtered = useMemo(() => {
    const sorted = [...items].sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    if (!search) return sorted;
    return sorted.filter((n) => n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase()));
  }, [items, search]);

  useEffect(() => {
    if (!selectedId && filtered.length > 0) setSelectedId(filtered[0].id);
  }, [filtered, selectedId]);

  const selected = items.find((n) => n.id === selectedId) ?? null;

  const handleCreate = () => {
    const note: Note = {
      id: crypto.randomUUID(),
      title: t.notes.untitled,
      content: "",
      tags: [],
      pinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    add(note);
    setSelectedId(note.id);
  };

  const handleDelete = (note: Note) => {
    remove(note.id);
    if (selectedId === note.id) setSelectedId(null);
    toast(t.common.delete, { description: note.title });
  };

  const patch = (fields: Partial<Note>) => {
    if (!selected) return;
    update(selected.id, { ...fields, updatedAt: new Date().toISOString() });
  };

  if (isLoading && items.length === 0) {
    return (
      <div>
        <PageHeader title={t.notes.title} description={t.notes.subtitle} />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr]">
          <Skeleton className="h-[60vh] w-full" />
          <Skeleton className="h-[60vh] w-full" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div>
        <PageHeader
          title={t.notes.title}
          description={t.notes.subtitle}
          actions={<Button variant="gradient" size="sm" onClick={handleCreate}><Plus className="h-4 w-4" /> {t.notes.newNote}</Button>}
        />
        <EmptyState icon={NotebookPen} title={t.notes.emptyTitle} description={t.notes.emptyDesc} actionLabel={t.notes.newNote} onAction={handleCreate} />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={t.notes.title}
        description={t.notes.subtitle}
        actions={<Button variant="gradient" size="sm" onClick={handleCreate}><Plus className="h-4 w-4" /> {t.notes.newNote}</Button>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr]">
        <div className="rounded-2xl border border-border bg-card">
          <div className="relative p-3">
            <Search className="pointer-events-none absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder={t.notes.searchPlaceholder} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <ScrollArea className="h-[60vh] px-2 pb-2">
            <div className="space-y-1">
              {filtered.map((note) => (
                <NoteListItem key={note.id} note={note} active={note.id === selectedId} onClick={() => setSelectedId(note.id)} />
              ))}
            </div>
          </ScrollArea>
        </div>

        {selected ? (
          <motion.div key={selected.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <Input
                value={selected.title}
                onChange={(e) => patch({ title: e.target.value })}
                className="border-none px-0 text-lg font-semibold shadow-none focus-visible:ring-0"
                placeholder={t.notes.untitled}
              />
              <div className="flex shrink-0 items-center gap-1">
                <Button variant="ghost" size="icon-sm" onClick={() => patch({ pinned: !selected.pinned })}>
                  <Pin className={selected.pinned ? "h-4 w-4 fill-current text-primary" : "h-4 w-4"} />
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={() => handleDelete(selected)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">{formatTemplate(t.notes.lastEdited, { time: formatRelativeTime(selected.updatedAt, toIntlRelativeLocale(locale)) })}</p>
            <Textarea
              value={selected.content}
              onChange={(e) => patch({ content: e.target.value })}
              placeholder={t.notes.startWriting}
              className="min-h-[40vh] resize-none border-none px-0 shadow-none focus-visible:ring-0"
            />
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {selected.tags.map((tag) => (
                <Badge key={tag} variant="outline">{tag}</Badge>
              ))}
              <Input
                placeholder={t.notes.addTag}
                className="h-7 w-32 text-xs"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.currentTarget.value.trim()) {
                    patch({ tags: [...selected.tags, e.currentTarget.value.trim()] });
                    e.currentTarget.value = "";
                  }
                }}
              />
            </div>
          </motion.div>
        ) : (
          <EmptyState icon={NotebookPen} title={t.notes.selectNote} description={t.notes.selectNoteDesc} />
        )}
      </div>
    </div>
  );
}
