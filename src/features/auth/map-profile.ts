import type { Database } from "@/types/database";
import type { SocialLink, User } from "@/types";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export function profileRowToUser(profile: ProfileRow, email: string, joinedAt: string): User {
  return {
    id: profile.id,
    name: profile.name,
    email,
    avatarUrl: profile.avatar_url ?? undefined,
    bio: profile.bio ?? undefined,
    title: profile.title ?? undefined,
    location: profile.location ?? undefined,
    level: profile.level,
    xp: profile.xp,
    xpToNextLevel: profile.xp_to_next_level,
    streak: profile.streak,
    joinedAt,
    skills: profile.skills,
    languages: profile.languages,
    socialLinks: (profile.social_links as unknown as SocialLink[]) ?? [],
  };
}

export function userPatchToProfileUpdate(patch: Partial<User>): Partial<ProfileRow> {
  const update: Partial<ProfileRow> = {};
  if (patch.name !== undefined) update.name = patch.name;
  if (patch.title !== undefined) update.title = patch.title ?? null;
  if (patch.location !== undefined) update.location = patch.location ?? null;
  if (patch.bio !== undefined) update.bio = patch.bio ?? null;
  if (patch.avatarUrl !== undefined) update.avatar_url = patch.avatarUrl ?? null;
  if (patch.skills !== undefined) update.skills = patch.skills;
  if (patch.languages !== undefined) update.languages = patch.languages;
  if (patch.socialLinks !== undefined) update.social_links = patch.socialLinks as unknown as ProfileRow["social_links"];
  return update;
}
