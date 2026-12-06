import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Pencil, Plus, Star } from "lucide-react"
import { projectService } from "@/modules/projects"
import { StatusBadge } from "@/components/admin/status-badge"
import { DeleteProjectButton } from "@/components/admin/delete-project-button"
import { requireAdministrator } from "@/modules/auth"

export default async function AdminProjectsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireAdministrator()
  const [{ saved }, projects] = await Promise.all([searchParams, projectService.listAll()])
  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Contenu</p><h1 className="mt-2 text-3xl font-bold">Projets</h1><p className="mt-2 text-sm text-muted-foreground">Crée, organise et publie tes réalisations.</p></div><Link href="/admin/projects/new" className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"><Plus className="h-4 w-4" />Nouveau projet</Link></div>
      {saved && <div className="mt-6 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">Le projet a bien été enregistré.</div>}
      <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
        <div className="hidden grid-cols-[1fr_140px_100px_120px] gap-4 border-b border-border bg-secondary/40 px-5 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground md:grid"><span>Projet</span><span>Statut</span><span>Ordre</span><span className="text-right">Actions</span></div>
        <div className="divide-y divide-border">{projects.map((project) => (
          <article key={project.id} className="grid gap-4 p-4 md:grid-cols-[1fr_140px_100px_120px] md:items-center md:px-5">
            <div className="flex min-w-0 items-center gap-4"><div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-border bg-secondary"><Image src={project.image} alt="" fill className="object-cover" sizes="80px" /></div><div className="min-w-0"><div className="flex items-center gap-2"><h2 className="truncate font-medium">{project.title}</h2>{project.featured && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}</div><p className="mt-1 truncate text-xs text-muted-foreground">{project.tags.join(" · ")}</p></div></div>
            <div><StatusBadge status={project.status} /></div><span className="text-sm text-muted-foreground">{project.displayOrder}</span>
            <div className="flex justify-end gap-2"><Link href={`/#projects`} aria-label="Voir le portfolio" className="rounded-md border border-border p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"><ExternalLink className="h-4 w-4" /></Link><Link href={`/admin/projects/${project.id}/edit`} aria-label={`Modifier ${project.title}`} className="rounded-md border border-border p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"><Pencil className="h-4 w-4" /></Link><DeleteProjectButton projectId={project.id} title={project.title} /></div>
          </article>
        ))}{projects.length === 0 && <div className="p-12 text-center"><FolderEmpty /><p className="mt-3 font-medium">Aucun projet</p><p className="mt-1 text-sm text-muted-foreground">Crée ton premier projet administrable.</p></div>}</div>
      </div>
    </>
  )
}

function FolderEmpty() { return <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary"><Plus className="h-5 w-5" /></div> }
