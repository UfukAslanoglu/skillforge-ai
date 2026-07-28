import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/15 to-accent-500/15 text-primary"
      >
        <Compass className="h-7 w-7" />
      </motion.div>
      <div className="space-y-2">
        <h1 className="text-5xl font-semibold tracking-tight">{t.notFound.title}</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          {t.notFound.desc}
        </p>
      </div>
      <Button asChild variant="gradient">
        <Link to="/">{t.notFound.back}</Link>
      </Button>
    </div>
  );
}
