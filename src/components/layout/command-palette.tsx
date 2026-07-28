import { useNavigate } from "react-router-dom";
import { LogOut, Moon, Sun } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Icon } from "@/components/shared/icon";
import { primaryNavItems, secondaryNavItems } from "@/config/nav-items";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();
  const { toggleTheme, resolvedTheme } = useTheme();
  const { signOut } = useAuth();
  const { t } = useLanguage();

  const go = (href: string) => {
    navigate(href);
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder={t.commandPalette.searchPlaceholder} />
      <CommandList>
        <CommandEmpty>{t.commandPalette.noResults}</CommandEmpty>
        <CommandGroup heading={t.commandPalette.navigate}>
          {[...primaryNavItems, ...secondaryNavItems].map((item) => (
            <CommandItem key={item.href} onSelect={() => go(item.href)}>
              <Icon name={item.icon} className="h-4 w-4" />
              {t.nav[item.labelKey]}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={t.commandPalette.actions}>
          <CommandItem onSelect={toggleTheme}>
            {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {t.topbar.toggleTheme}
          </CommandItem>
          <CommandItem onSelect={() => { signOut(); onOpenChange(false); }}>
            <LogOut className="h-4 w-4" />
            {t.common.signOut}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
