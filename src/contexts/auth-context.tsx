import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { profileRowToUser, userPatchToProfileUpdate } from "@/features/auth/map-profile";
import type { User } from "@/types";

interface AuthContextValue {
  user: User | null;
  status: "authenticated" | "unauthenticated" | "loading";
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<{ needsEmailConfirmation: boolean }>;
  signOut: () => void;
  updateUser: (patch: Partial<User>) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

async function loadUserFromSession(session: Session): Promise<User | null> {
  const { data: profile, error } = await supabase.from("profiles").select("*").eq("id", session.user.id).single();
  if (error || !profile) return null;
  return profileRowToUser(profile, session.user.email ?? "", session.user.created_at);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthContextValue["status"]>("loading");

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setStatus("unauthenticated");
      return;
    }

    let isMounted = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!isMounted) return;
      if (data.session) {
        const loadedUser = await loadUserFromSession(data.session);
        if (!isMounted) return;
        setUser(loadedUser);
        setStatus(loadedUser ? "authenticated" : "unauthenticated");
      } else {
        setStatus("unauthenticated");
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!isMounted) return;
      if (session) {
        const loadedUser = await loadUserFromSession(session);
        if (!isMounted) return;
        setUser(loadedUser);
        setStatus(loadedUser ? "authenticated" : "unauthenticated");
      } else {
        setUser(null);
        setStatus("unauthenticated");
      }
    });

    return () => {
      isMounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        // Explicit redirect target so confirmation emails always send the
        // user back to whichever domain SkillForge AI is actually running
        // on, regardless of the Supabase project's shared "Site URL"
        // default (which may point at a different app using the same
        // Supabase project).
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) throw error;
    return { needsEmailConfirmation: !data.session };
  }, []);

  const signOut = useCallback(() => {
    supabase.auth.signOut();
  }, []);

  const updateUser = useCallback(
    async (patch: Partial<User>) => {
      if (!user) return;
      const update = userPatchToProfileUpdate(patch);
      const { error } = await supabase.from("profiles").update(update).eq("id", user.id);
      if (error) throw error;
      setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    },
    [user]
  );

  const value = useMemo(
    () => ({ user, status, signIn, signUp, signOut, updateUser }),
    [user, status, signIn, signUp, signOut, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
