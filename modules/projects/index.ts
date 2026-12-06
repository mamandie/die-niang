import { ProjectService } from "./application/project-service"
import { PrismaProjectRepository } from "./infrastructure/prisma-project-repository"

export const projectService = new ProjectService(new PrismaProjectRepository())
export { staticProjectFallback } from "./application/project-service"
export type { ProjectEntity, ProjectInput, ProjectStatus } from "./domain/project"

