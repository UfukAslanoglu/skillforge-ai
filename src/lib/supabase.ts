import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * Supabase client placeholder.
 *
 * SkillForge AI is currently running on local storage for persistence (see
 * src/lib/storage.ts and the per-feature hooks in src/features/*). This
 * client is wired up so that swapping any feature over to Supabase is a
 * matter of pointing its hook at these tables instead of localStorage.
 *
 * Set the following in a `.env.local` file to activate it:
 *   VITE_SUPABASE_URL=your-project-url
 *   VITE_SUPABASE_ANON_KEY=your-anon-key
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
