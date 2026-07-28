import { motion } from "framer-motion";
import { Code2, Link2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PortfolioProjectCard } from "@/features/portfolio/components/portfolio-project-card";
import { useAuth } from "@/hooks/use-auth";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { getInitials } from "@/lib/format";
import { useLanguage } from "@/hooks/use-language";

export function PortfolioPage() {
  const { user } = useAuth();
  const { items: projects } = useProjects();
  const { t } = useLanguage();

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.origin + "/portfolio");
    toast.success(t.portfolio.linkCopied);
  };

  return (
    <div>
      <PageHeader
        title={t.portfolio.title}
        description={t.portfolio.subtitle}
        actions={
          <Button variant="outline" size="sm" onClick={copyLink}>
            <Link2 className="h-4 w-4" /> {t.portfolio.copyLink}
          </Button>
        }
      />

      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <Card className="relative overflow-hidden p-8 text-center">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.04]" />
          <Avatar className="relative z-10 mx-auto h-16 w-16">
            <AvatarImage src={user?.avatarUrl} alt={user?.name} />
            <AvatarFallback className="text-base">{user ? getInitials(user.name) : "SF"}</AvatarFallback>
          </Avatar>
          <h2 className="relative z-10 mt-4 text-xl font-semibold">{user?.name}</h2>
          <p className="relative z-10 text-sm text-muted-foreground">{user?.title}</p>
          <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-1.5">
            {user?.skills.map((skill) => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </Card>
      </motion.div>

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">{t.portfolio.featuredProjects}</h3>
        {projects.length === 0 ? (
          <EmptyState icon={Code2} title={t.portfolio.emptyTitle} description={t.portfolio.emptyDesc} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <PortfolioProjectCard key={project.id} project={project} delay={index * 0.05} />
            ))}
          </div>
        )}
      </div>

      <Card className="mt-6 flex flex-col items-center gap-3 border-dashed p-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
            <Code2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium">{t.portfolio.connectGithub}</p>
            <p className="text-xs text-muted-foreground">{t.portfolio.connectGithubDesc}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" disabled>{t.portfolio.comingSoon}</Button>
      </Card>
    </div>
  );
}
