import type { ProjectEntity, ProjectInput } from "../domain/project"

export interface ProjectRepository {
  listAll(): Promise<ProjectEntity[]>
  listPublished(): Promise<ProjectEntity[]>
  findById(id: string): Promise<ProjectEntity | null>
  save(input: ProjectInput, id?: string): Promise<ProjectEntity>
  remove(id: string): Promise<void>
}

