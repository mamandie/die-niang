import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../generated/prisma/client"
import { hashPassword } from "../modules/auth/infrastructure/password-hasher"
import { projects } from "../lib/content"

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error("DATABASE_URL is required")

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) })

async function main() {
  const email = (process.env.ADMIN_EMAIL || "dieniang32@gmail.com").toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password || password.length < 12) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD (12 characters minimum) are required")
  }

  const passwordHash = await hashPassword(password)
  await prisma.administrator.upsert({
    where: { email },
    create: {
      email,
      name: "Dié NIANG",
      passwordHash,
      role: "OWNER",
    },
    update: { active: true, passwordHash },
  })

  for (const [displayOrder, item] of projects.entries()) {
    const project = await prisma.project.upsert({
      where: { slug: item.id },
      create: {
        slug: item.id,
        title: item.title,
        imageUrl: item.image,
        demoUrl: item.demoUrl === "#" ? null : item.demoUrl,
        repositoryUrl: item.repoUrl === "#" ? null : item.repoUrl,
        featured: item.featured ?? false,
        status: "PUBLISHED",
        displayOrder,
        publishedAt: new Date(),
      },
      update: {
        title: item.title,
        imageUrl: item.image || null,
        demoUrl: item.demoUrl || null,
        repositoryUrl: item.repoUrl || null,
        featured: item.featured ?? false,
        status: "PUBLISHED",
        displayOrder,
      },
    })

    for (const locale of ["FR", "EN"] as const) {
      await prisma.projectTranslation.upsert({
        where: { projectId_locale: { projectId: project.id, locale } },
        create: {
          projectId: project.id,
          locale,
          description: locale === "FR" ? item.description.fr : item.description.en,
        },
        update: { description: locale === "FR" ? item.description.fr : item.description.en },
      })
    }

    for (const name of item.tags) {
      const technology = await prisma.technology.upsert({
        where: { name },
        create: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") },
        update: {},
      })
      await prisma.projectTechnology.upsert({
        where: { projectId_technologyId: { projectId: project.id, technologyId: technology.id } },
        create: { projectId: project.id, technologyId: technology.id },
        update: {},
      })
    }
  }
  console.log(`Administrator ready: ${email}`)
  console.log(`${projects.length} portfolio projects ready`)
}

main()
  .finally(() => prisma.$disconnect())
