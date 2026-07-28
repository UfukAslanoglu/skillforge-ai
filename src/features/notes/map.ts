import type { Database } from "@/types/database";
import type { Note } from "@/types";

type NoteRow = Database["public"]["Tables"]["notes"]["Row"];

export function rowToNote(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    tags: row.tags,
    pinned: row.pinned,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function noteToInsertRow(note: Note, userId: string): Database["public"]["Tables"]["notes"]["Insert"] {
  return {
    id: note.id,
    user_id: userId,
    title: note.title,
    content: note.content,
    tags: note.tags,
    pinned: note.pinned,
  };
}

export function notePatchToUpdateRow(patch: Partial<Note>): Database["public"]["Tables"]["notes"]["Update"] {
  const update: Database["public"]["Tables"]["notes"]["Update"] = {};
  if (patch.title !== undefined) update.title = patch.title;
  if (patch.content !== undefined) update.content = patch.content;
  if (patch.tags !== undefined) update.tags = patch.tags;
  if (patch.pinned !== undefined) update.pinned = patch.pinned;
  return update;
}
