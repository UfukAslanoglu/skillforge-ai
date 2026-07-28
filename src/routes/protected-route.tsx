import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

function AuthLoadingScreen() {
  return (
    <div className="flex h-dvh items-center justify-center bg-background">
      <motion.div
        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-[var(--shadow-premium-glow)]"
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
    </div>
  );
}

/**
 * Historically this redirected unauthenticated visitors straight to
 * /login. It now lets anyone browse every page — the app has nothing
 * sensitive to show a signed-out visitor since every data hook is scoped to
 * the current user's id and returns empty results with no session. Any
 * action that would actually write data goes through useRequireAuth, which
 * sends the visitor to /login only when they try to do something that
 * needs an account.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();

  if (status === "loading") {
    return <AuthLoadingScreen />;
  }

  return <>{children}</>;
}
