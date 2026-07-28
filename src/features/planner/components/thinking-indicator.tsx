import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function ThinkingIndicator() {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-secondary/30 py-16 text-center"
    >
      <motion.div
        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-[var(--shadow-premium-glow)]"
      >
        <Sparkles className="h-6 w-6" />
      </motion.div>
      <div className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
        {t.planner.thinking}
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          >
            .
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
