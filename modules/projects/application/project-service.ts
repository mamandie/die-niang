import { projects as staticProjects } from "@/lib/content"
import type { ProjectEntity, ProjectInput } from "../domain/project"
import type { ProjectRepository } from "./project-repository"

export class ProjectService {
  constructor(private readonly repository: ProjectRepository) {}

  listAll() {
    return this.repository.listAll()
  }

  listPublished() {
    return this.repository.listPublished()
  }

  findById(id: string) {
    return this.repository.findById(id)
  }

  save(input: ProjectInput, id?: string) {
    return this.repository.save(input, id)
  }

  remove(id: string) {
    return this.repository.remove(id)
  }
}

export function staticProjectFallback(): ProjectEntity[] {
  return staticProjects.map((project, index) => ({
    ...project,
    slug: project.id,
    featured: project.featured ?? false,
    status: "PUBLISHED",
    displayOrder: index,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  }))
}

