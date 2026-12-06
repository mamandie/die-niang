import type { Locale, Prisma, ProjectStatus } from "@/generated/prisma/client"
import { getPrisma } from "@/modules/shared/infrastructure/database/prisma"
import type { ProjectRepository } from "../application/project-repository"
import type { ProjectEntity, ProjectInput } from "../domain/project"

type ProjectRecord = Prisma.ProjectGetPayload<{
  include: { translations: true; technologies: { include: { technology: true } } }
}>

function toEntity(project: ProjectRecord): ProjectEntity {
  const description = { fr: "", en: "" }
  for (const translation of project.translations) {
    description[translation.locale === "FR" ? "fr" : "en"] = translation.description
  }

  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    description,
    tags: project.technologies.map(({ technology }) => technology.name),
    image: project.imageUrl || "/placeholder.svg",
    demoUrl: project.demoUrl || undefined,
    repoUrl: project.repositoryUrl || undefined,
    featured: project.featured,
    status: project.status,
    displayOrder: project.displayOrder,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  }
}

const include = {
  translations: true,
  technologies: { include: { technology: true } },
} satisfies Prisma.ProjectInclude

export class PrismaProjectRepository implements ProjectRepository {
  async listAll() {
    const projects = await getPrisma().project.findMany({
      include,
      orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
    })
    return projects.map(toEntity)
  }

  async listPublished() {
    const projects = await getPrisma().project.findMany({
      where: { status: "PUBLISHED" },
      include,
      orderBy: [{ featured: "desc" }, { displayOrder: "asc" }, { publishedAt: "desc" }],
    })
    return projects.map(toEntity)
  }

  async findById(id: string) {
    const project = await getPrisma().project.findUnique({ where: { id }, include })
    return project ? toEntity(project) : null
  }

  async save(input: ProjectInput, id?: string) {
    const prisma = getPrisma()
    const technologies = input.tags.map((name) => ({
      where: { name },
      create: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") },
    }))
    const data = {
      slug: input.slug,
      title: input.title,
      imageUrl: input.imageUrl,
      demoUrl: input.demoUrl,
      repositoryUrl: input.repositoryUrl,
      featured: input.featured,
      status: input.status as ProjectStatus,
      displayOrder: input.displayOrder,
      publishedAt: input.status === "PUBLISHED" ? new Date() : null,
    }

    const saved = await prisma.$transaction(async (tx) => {
      const project = id
        ? await tx.project.update({ where: { id }, data })
        : await tx.project.create({ data })

      await tx.projectTranslation.deleteMany({ where: { projectId: project.id } })
      await tx.projectTranslation.createMany({
        data: [
          { projectId: project.id, locale: "FR" as Locale, description: input.descriptionFr },
          { projectId: project.id, locale: "EN" as Locale, description: input.descriptionEn },
        ],
      })
      await tx.projectTechnology.deleteMany({ where: { projectId: project.id } })

      for (const technology of technologies) {
        const savedTechnology = await tx.technology.upsert({
          where: technology.where,
          create: technology.create,
          update: {},
        })
        await tx.projectTechnology.create({
          data: { projectId: project.id, technologyId: savedTechnology.id },
        })
      }

      return tx.project.findUniqueOrThrow({ where: { id: project.id }, include })
    })

    return toEntity(saved)
  }

  async remove(id: string) {
    await getPrisma().project.delete({ where: { id } })
  }
}

