import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";

/**
 * Guards write actions (add/update/delete/toggle) so signed-out visitors can
 * still browse every page, but the moment they try to actually change data
 * they're sent to /login instead of the request silently failing against
 * Supabase's row-level security.
 */
export function useRequireAuth() {
  const { status } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  return useCallback(
    (action: () => void) => {
      if (status !== "authenticated") {
        toast.error(t.auth.signInRequired);
        navigate("/login");
        return;
      }
      action();
    },
    [status, t, navigate]
  );
}
