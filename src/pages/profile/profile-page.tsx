import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Pencil, Zap } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { AchievementBadge } from "@/features/profile/components/achievement-badge";
import { ExperienceTimeline } from "@/features/profile/components/experience-timeline";
import { EditProfileDialog } from "@/features/profile/components/edit-profile-dialog";
import { SocialLinksRow } from "@/features/profile/components/social-links-row";
import { useAuth } from "@/hooks/use-auth";
import { useProjects } from "@/features/projects/hooks/use-projects";
import { seedAchievements, seedExperience } from "@/lib/seed-data";
import { xpProgressPercent } from "@/lib/gamification";
import { getInitials, formatCompactNumber } from "@/lib/format";
import { EmptyState } from "@/components/shared/empty-state";
import { Briefcase, UserCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";
import { formatTemplate } from "@/lib/i18n";

export function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { items: projects } = useProjects();
  const { t } = useLanguage();
  const [editOpen, setEditOpen] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div>
        <PageHeader title={t.profile.title} description={t.profile.subtitle} />
        <EmptyState
          icon={UserCircle2}
          title={t.auth.guestPromptTitle}
          description={t.auth.guestPromptDesc}
          actionLabel={t.auth.signIn}
          onAction={() => navigate("/login")}
        />
      </div>
    );
  }

  const featuredProjects = projects.slice(0, 3);

  return (
    <div>
      <PageHeader title={t.profile.title} description={t.profile.subtitle} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="lg:col-span-1">
          <Card className="p-6 text-center">
            <Avatar className="mx-auto h-20 w-20">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback className="text-lg">{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <h2 className="mt-4 text-lg font-semibold">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.title}</p>
            {user.location && (
              <p className="mt-1 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" /> {user.location}
              </p>
            )}
            {user.bio && <p className="mt-3 text-sm text-muted-foreground">{user.bio}</p>}

            <div className="mt-4 flex justify-center">
              <SocialLinksRow links={user.socialLinks} />
            </div>

            <Button variant="outline" size="sm" className="mt-5 w-full" onClick={() => setEditOpen(true)}>
              <Pencil className="h-3.5 w-3.5" /> {t.profile.editProfile}
            </Button>

            <div className="mt-6 space-y-2 border-t border-border pt-5 text-left">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 font-medium"><Zap className="h-3.5 w-3.5 text-primary" /> {formatTemplate(t.profile.levelLabel, { level: user.level })}</span>
                <span className="text-muted-foreground">{formatCompactNumber(user.xp)} / {formatCompactNumber(user.xpToNextLevel)} XP</span>
              </div>
              <Progress value={xpProgressPercent(user)} className="h-1.5" />
            </div>

            {user.skills.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-1.5 border-t border-border pt-5">
                {user.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            )}

            {user.languages.length > 0 && (
              <p className="mt-3 text-xs text-muted-foreground">{t.profile.speaks} {user.languages.join(", ")}</p>
            )}
          </Card>
        </motion.div>

        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>{t.profile.achievements}</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-5">
                {seedAchievements.map((achievement, index) => (
                  <AchievementBadge key={achievement.id} achievement={achievement} delay={index * 0.05} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>{t.profile.experience}</CardTitle></CardHeader>
            <CardContent>
              <ExperienceTimeline items={seedExperience} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>{t.profile.portfolioPreview}</CardTitle></CardHeader>
            <CardContent>
              {featuredProjects.length === 0 ? (
                <EmptyState icon={Briefcase} title={t.dashboard.noProjects} description={t.profile.noProjectsDesc} />
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {featuredProjects.map((project) => (
                    <div key={project.id} className="rounded-xl border border-border p-3">
                      <p className="truncate text-sm font-medium">{project.name}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{project.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <EditProfileDialog open={editOpen} onOpenChange={setEditOpen} user={user} onSubmit={updateUser} />
    </div>
  );
}
