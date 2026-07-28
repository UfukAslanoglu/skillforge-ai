import { LogOut, Monitor, Moon, Sun, UserCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "@/hooks/use-theme";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useLanguage } from "@/hooks/use-language";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { cn } from "@/lib/utils";

interface NotificationPrefs {
  taskReminders: boolean;
  weeklyDigest: boolean;
  achievementAlerts: boolean;
  projectDeadlines: boolean;
}

export function SettingsPage() {
  const { t } = useLanguage();
  const { user, signOut, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();

  const THEME_OPTIONS = [
    { value: "light", label: t.settings.light, icon: Sun },
    { value: "dark", label: t.settings.dark, icon: Moon },
    { value: "system", label: t.settings.system, icon: Monitor },
  ] as const;
  const [notifications, setNotifications] = useLocalStorage<NotificationPrefs>("notification-prefs", {
    taskReminders: true,
    weeklyDigest: true,
    achievementAlerts: true,
    projectDeadlines: false,
  });

  const navigate = useNavigate();

  if (!user) {
    return (
      <div>
        <PageHeader title={t.settings.title} description={t.settings.subtitle} />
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

  const toggleNotification = (key: keyof NotificationPrefs) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <PageHeader title={t.settings.title} description={t.settings.subtitle} />

      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">{t.settings.account}</TabsTrigger>
          <TabsTrigger value="appearance">{t.settings.appearance}</TabsTrigger>
          <TabsTrigger value="notifications">{t.settings.notifications}</TabsTrigger>
        </TabsList>

        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.accountDetails}</CardTitle>
              <CardDescription>{t.settings.accountDetailsDesc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="settings-name">{t.settings.name}</Label>
                  <Input id="settings-name" defaultValue={user.name} onBlur={(e) => updateUser({ name: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-email">{t.settings.email}</Label>
                  <Input id="settings-email" defaultValue={user.email} disabled />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{t.settings.signOutTitle}</p>
                  <p className="text-xs text-muted-foreground">{t.settings.signOutDesc}</p>
                </div>
                <Button variant="destructive" size="sm" onClick={signOut}>
                  <LogOut className="h-4 w-4" /> {t.settings.signOutTitle}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.theme}</CardTitle>
              <CardDescription>{t.settings.themeDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {THEME_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors",
                      theme === option.value ? "border-primary bg-primary/5" : "border-border hover:bg-accent-surface"
                    )}
                  >
                    <option.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>{t.settings.language}</CardTitle>
              <CardDescription>{t.settings.languageDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <LanguageSwitcher />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.notifPrefs}</CardTitle>
              <CardDescription>{t.settings.notifPrefsDesc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1">
              {(
                [
                  ["taskReminders", t.settings.taskReminders, t.settings.taskRemindersDesc],
                  ["weeklyDigest", t.settings.weeklyDigest, t.settings.weeklyDigestDesc],
                  ["achievementAlerts", t.settings.achievementAlerts, t.settings.achievementAlertsDesc],
                  ["projectDeadlines", t.settings.projectDeadlines, t.settings.projectDeadlinesDesc],
                ] as const
              ).map(([key, label, description]) => (
                <div key={key} className="flex items-center justify-between border-b border-border py-3.5 last:border-0">
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                  <Switch
                    checked={notifications[key]}
                    onCheckedChange={() => {
                      toggleNotification(key);
                      toast.success(`${label} ${notifications[key] ? t.common.disabled : t.common.enabled}`);
                    }}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
