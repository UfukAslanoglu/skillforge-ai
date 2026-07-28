import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { formatDate } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";
import { toIntlLocale } from "@/lib/i18n";
import type { ExperienceItem } from "@/types";

export function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  const { t, locale } = useLanguage();
  const intlLocale = toIntlLocale(locale);
  return (
    <ol className="space-y-5">
      {items.map((item, index) => (
        <motion.li
          key={item.id}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.08 }}
          className="relative flex gap-4 pl-1"
        >
          {index !== items.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-6px)] w-px bg-border" />}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Briefcase className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium">{item.role} · {item.organization}</p>
            <p className="text-xs text-muted-foreground">
              {formatDate(item.startDate, { month: "short", year: "numeric" }, intlLocale)} — {item.endDate ? formatDate(item.endDate, { month: "short", year: "numeric" }, intlLocale) : t.common.present}
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">{item.description}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
