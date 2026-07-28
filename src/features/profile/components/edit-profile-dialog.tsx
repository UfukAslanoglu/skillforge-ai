import { useEffect } from "react";
import { useForm } from "react-hook-form";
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
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/use-language";
import type { User } from "@/types";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  title: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().max(280, "Keep it under 280 characters").optional(),
  skills: z.string().optional(),
  languages: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
  onSubmit: (patch: Partial<User>) => void;
}

export function EditProfileDialog({ open, onOpenChange, user, onSubmit }: EditProfileDialogProps) {
  const { t } = useLanguage();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      title: user.title,
      location: user.location,
      bio: user.bio,
      skills: user.skills.join(", "),
      languages: user.languages.join(", "),
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: user.name,
        title: user.title,
        location: user.location,
        bio: user.bio,
        skills: user.skills.join(", "),
        languages: user.languages.join(", "),
      });
    }
  }, [open, user, reset]);

  const submit = (values: ProfileFormValues) => {
    onSubmit({
      name: values.name,
      title: values.title,
      location: values.location,
      bio: values.bio,
      skills: values.skills ? values.skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
      languages: values.languages ? values.languages.split(",").map((s) => s.trim()).filter(Boolean) : [],
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t.profile.editProfile}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">{t.forms.name}</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="title">{t.forms.title}</Label>
              <Input id="title" placeholder="Full-Stack Developer" {...register("title")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location">{t.profile.locationLabel}</Label>
            <Input id="location" placeholder="Remote" {...register("location")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bio">{t.profile.bioLabel}</Label>
            <Textarea id="bio" {...register("bio")} />
            {errors.bio && <p className="text-xs text-destructive">{errors.bio.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="skills">{t.profile.skillsLabel}</Label>
            <Input id="skills" {...register("skills")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="languages">{t.profile.languagesLabel}</Label>
            <Input id="languages" {...register("languages")} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>{t.common.cancel}</Button>
            <Button type="submit" variant="gradient" disabled={isSubmitting}>{t.common.save}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
