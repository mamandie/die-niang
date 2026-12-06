import { notFound } from "next/navigation"
import { ProjectForm } from "@/components/admin/project-form"
import { projectService } from "@/modules/projects"
import { requireAdministrator } from "@/modules/auth"

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdministrator()
  const { id } = await params
  const project = await projectService.findById(id)
  if (!project) notFound()
  return <><div className="mb-8"><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Projets</p><h1 className="mt-2 text-3xl font-bold">Modifier {project.title}</h1><p className="mt-2 text-sm text-muted-foreground">Mets à jour le contenu ou son état de publication.</p></div><ProjectForm project={project} /></>
}
