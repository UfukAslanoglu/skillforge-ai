import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icon, HABIT_ICON_OPTIONS } from "@/components/shared/icon";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

const habitSchema = z.object({
  name: z.string().min(2, "Name is required"),
  icon: z.string(),
  color: z.enum(["primary", "accent", "warning", "success"]),
});

type HabitFormValues = z.infer<typeof habitSchema>;

interface HabitFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: HabitFormValues) => void;
}

const COLORS: HabitFormValues["color"][] = ["primary", "accent", "warning", "success"];

export function HabitFormDialog({ open, onOpenChange, onSubmit }: HabitFormDialogProps) {
  const { t } = useLanguage();
  const { register, handleSubmit, control, reset, formState: { errors, isSubmitting } } = useForm<HabitFormValues>({
    resolver: zodResolver(habitSchema),
    defaultValues: { name: "", icon: "Flame", color: "primary" },
  });

  const submit = (values: HabitFormValues) => {
    onSubmit(values);
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t.forms.newHabitTitle}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">{t.forms.habitName}</Label>
            <Input id="name" placeholder="Read for 20 minutes" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>{t.forms.icon}</Label>
            <Controller
              control={control}
              name="icon"
              render={({ field }) => (
                <div className="grid grid-cols-5 gap-2">
                  {HABIT_ICON_OPTIONS.map((iconName) => (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => field.onChange(iconName)}
                      className={cn(
                        "flex h-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent-surface",
                        field.value === iconName && "border-primary bg-primary/10 text-primary"
                      )}
                    >
                      <Icon name={iconName} className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              )}
            />
          </div>

          <div className="space-y-1.5">
            <Label>{t.forms.color}</Label>
            <Controller
              control={control}
              name="color"
              render={({ field }) => (
                <div className="flex gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => field.onChange(color)}
                      className={cn(
                        "h-8 flex-1 rounded-lg border-2 border-transparent capitalize text-xs font-medium transition-all",
                        color === "primary" && "bg-primary/15 text-primary",
                        color === "accent" && "bg-accent-500/15 text-accent-600",
                        color === "warning" && "bg-warning-500/15 text-warning-600",
                        color === "success" && "bg-success-500/15 text-success-600",
                        field.value === color && "border-current"
                      )}
                    >
                      {t.colors[color]}
                    </button>
                  ))}
                </div>
              )}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>{t.common.cancel}</Button>
            <Button type="submit" variant="gradient" disabled={isSubmitting}>{t.habits.newHabit}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
