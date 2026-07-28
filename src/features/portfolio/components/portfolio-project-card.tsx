import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/use-language";
import type { Project } from "@/types";

export function PortfolioProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const { t } = useLanguage();
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay }} whileHover={{ y: -4 }}>
      <Card className="group h-full overflow-hidden">
        <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary-500/15 via-accent-500/10 to-transparent">
          <span className="text-2xl font-semibold text-gradient-brand">{project.name.slice(0, 2).toUpperCase()}</span>
        </div>
        <div className="space-y-3 p-5">
          <h3 className="font-semibold">{project.name}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="outline" className="text-[10px]">{tech}</Badge>
            ))}
          </div>
          <div className="flex items-center gap-3 pt-1 text-xs font-medium">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-primary">
                <Code2 className="h-3.5 w-3.5" /> {t.portfolio.sourceLink}
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-primary">
                <ExternalLink className="h-3.5 w-3.5" /> {t.portfolio.liveLink}
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
