import { z } from "zod"
import { createSlug } from "@/modules/shared/domain/slug"

const optionalUrl = z.union([z.literal(""), z.string().url("URL invalide")])

export const projectFormSchema = z.object({
  title: z.string().trim().min(2, "Le titre est requis").max(160),
  slug: z.string().trim().max(160),
  descriptionFr: z.string().trim().min(10, "La description française est trop courte"),
  descriptionEn: z.string().trim().min(10, "La description anglaise est trop courte"),
  tags: z.string().trim().min(1, "Ajoute au moins une technologie"),
  imageUrl: z.string().trim().max(1000),
  demoUrl: optionalUrl,
  repositoryUrl: optionalUrl,
  featured: z.boolean(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  displayOrder: z.coerce.number().int().min(0).max(9999),
}).transform((value) => ({
  ...value,
  slug: createSlug(value.slug || value.title),
  tags: [...new Set(value.tags.split(",").map((tag) => tag.trim()).filter(Boolean))],
  imageUrl: value.imageUrl || undefined,
  demoUrl: value.demoUrl || undefined,
  repositoryUrl: value.repositoryUrl || undefined,
}))

