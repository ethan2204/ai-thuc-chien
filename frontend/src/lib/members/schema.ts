import { z } from "zod";

export const RoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleSchema>;

export const RoleFilterSchema = z.enum(["All", "PM", "BA", "FE", "BE"]);
export type RoleFilter = z.infer<typeof RoleFilterSchema>;

export const ExperienceItemSchema = z.object({
  title: z.string().min(1),
  organization: z.string().min(1),
  period: z.string().min(1),
  description: z.string().min(1),
});

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  techStack: z.array(z.string().min(1)).min(1),
});

export const ContactsSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  portfolio: z.string().url().optional(),
});

export const MemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleSchema,
  avatarUrl: z.string().min(1),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  experience: z.array(ExperienceItemSchema).min(1),
  featuredProjects: z.array(FeaturedProjectSchema).min(1),
  contacts: ContactsSchema,
});

export type Member = z.infer<typeof MemberSchema>;

export const MembersListResponseSchema = z.object({
  members: z.array(MemberSchema),
  total: z.number().int().nonnegative(),
});

export type MembersListResponse = z.infer<typeof MembersListResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  member: MemberSchema,
});

export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;
