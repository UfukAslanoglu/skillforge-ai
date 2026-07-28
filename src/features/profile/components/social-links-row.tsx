import { Globe, Link as LinkIcon } from "lucide-react";
import type { SocialLink } from "@/types";

const LABELS: Record<SocialLink["platform"], string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "Twitter / X",
  website: "Website",
  dribbble: "Dribbble",
  youtube: "YouTube",
};

export function SocialLinksRow({ links }: { links: SocialLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.platform + link.url}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          {link.platform === "website" ? <Globe className="h-3.5 w-3.5" /> : <LinkIcon className="h-3.5 w-3.5" />}
          {LABELS[link.platform]}
        </a>
      ))}
    </div>
  );
}
