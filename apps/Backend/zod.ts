import { z } from "zod";

export const BoardSchema = z.object({
  title: z.string().trim().min(1, "Board title is required"),
  orgId: z.string().trim().min(1, "Organization id is required"),
});

export const BoardUpdateSchema = z.object({
  title: z.string().trim().min(1, "Board title is required").optional(),
});

export const SectionSchema = z.object({
  title: z.string().trim().min(1, "Section title is required"),
  boardId: z.string().trim().min(1, "Board id is required"),
});

export const SectionUpdateSchema = z.object({
  title: z.string().trim().min(1, "Section title is required").optional(),
});

export const IssueSchema = z.object({
  title: z.string().trim().min(1, "Issue title is required"),
  description: z.string().trim().min(1, "Issue description is required"),
});

export const UpdateIssueSchema = z.object({
  title: z.string().trim().min(1, "Issue title is required").optional(),
  description: z.string().trim().min(1, "Issue description is required").optional(),
}).refine((data) => data.title !== undefined || data.description !== undefined, {
  message: "At least one issue field must be provided",
  path: ["title"],
});

export const CommentsSchema = z.object({
  comment: z.string().trim().min(1, "Comment is required"),
});

export const MembershipSchema = z.object({
  email: z.string().trim().email("A valid email is required"),
  orgId: z.string().trim().min(1, "Organization id is required"),
});

export const OrgSchema = z.object({
  name: z.string().trim().min(1, "Organization name is required"),
  description: z.string().trim().min(1, "Organization description is required"),
});

export const updateOrgSchema = z.object({
  name: z.string().trim().min(1, "Organization name is required").optional(),
  description: z.string().trim().min(1, "Organization description is required").optional(),
}).refine((data) => data.name !== undefined || data.description !== undefined, {
  message: "At least one organization field must be provided",
  path: ["name"],
});

export default {
  BoardSchema,
  BoardUpdateSchema,
  SectionSchema,
  SectionUpdateSchema,
  IssueSchema,
  UpdateIssueSchema,
  CommentsSchema,
  MembershipSchema,
  OrgSchema,
  updateOrgSchema,
};
