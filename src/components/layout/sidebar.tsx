import { NavLink } from "react-router-dom";
import { ChevronsLeft, Sparkles } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { useLanguage } from "@/hooks/use-language";
import { primaryNavItems, secondaryNavItems } from "@/config/nav-items";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { NavItem } from "@/types";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onNavigate?: () => void;
}

function NavRow({ item, collapsed, onNavigate }: { item: NavItem; collapsed: boolean; onNavigate?: () => void }) {
  const { t } = useLanguage();
  const label = t.nav[item.labelKey];
  const link = (
    <NavLink
      to={item.href}
      end={item.href === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-accent-surface hover:text-accent-surface-foreground",
          collapsed && "justify-center px-0"
        )
      }
    >
      <Icon name={item.icon} className="h-[18px] w-[18px] shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </NavLink>
  );

  if (!collapsed) return link;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

export function Sidebar({ collapsed, onToggleCollapsed, onNavigate }: SidebarProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex h-full flex-col border-r border-border bg-card/60 backdrop-blur-xl">
        <div className={cn("flex h-16 items-center gap-2.5 px-4", collapsed && "justify-center px-0")}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-accent-500 shadow-[var(--shadow-premium-glow)]">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          {!collapsed && (
            <span className="text-sm font-semibold tracking-tight">
              SkillForge <span className="text-gradient-brand">AI</span>
            </span>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {primaryNavItems.map((item) => (
            <NavRow key={item.href} item={item} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </nav>

        <div className="space-y-1 border-t border-border px-3 py-3">
          {secondaryNavItems.map((item) => (
            <NavRow key={item.href} item={item} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </div>

        <button
          onClick={onToggleCollapsed}
          className="hidden h-10 items-center justify-center border-t border-border text-muted-foreground transition-colors hover:bg-accent-surface hover:text-accent-surface-foreground lg:flex"
        >
          <ChevronsLeft className={cn("h-4 w-4 transition-transform duration-300", collapsed && "rotate-180")} />
        </button>
      </div>
    </TooltipProvider>
  );
}
