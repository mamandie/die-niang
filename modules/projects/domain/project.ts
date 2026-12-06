export type ProjectStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED"

export interface ProjectEntity {
  id: string
  slug: string
  title: string
  description: { fr: string; en: string }
  tags: string[]
  image: string
  format?: "web" | "mobile" | "web-mobile"
  demoUrl?: string
  repoUrl?: string
  featured: boolean
  status: ProjectStatus
  displayOrder: number
  createdAt: Date
  updatedAt: Date
}

export interface ProjectInput {
  title: string
  slug: string
  descriptionFr: string
  descriptionEn: string
  tags: string[]
  imageUrl?: string
  demoUrl?: string
  repositoryUrl?: string
  featured: boolean
  status: ProjectStatus
  displayOrder: number
}

