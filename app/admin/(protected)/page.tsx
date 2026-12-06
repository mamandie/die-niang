import Link from "next/link"
import { ArrowUpRight, Eye, FilePenLine, FolderKanban, Plus } from "lucide-react"
import { projectService } from "@/modules/projects"
import { requireAdministrator } from "@/modules/auth"

export default async function AdminDashboardPage() {
  await requireAdministrator()
  const projects = await projectService.listAll()
  const published = projects.filter((project) => project.status === "PUBLISHED").length
  const drafts = projects.filter((project) => project.status === "DRAFT").length
  const cards = [
    { label: "Tous les projets", value: projects.length, icon: FolderKanban },
    { label: "Projets publiés", value: published, icon: Eye },
    { label: "Brouillons", value: drafts, icon: FilePenLine },
  ]
  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Tableau de bord</p><h1 className="mt-2 text-3xl font-bold">Vue d’ensemble</h1><p className="mt-2 text-sm text-muted-foreground">Pilote le contenu visible sur ton portfolio.</p></div>
        <Link href="/admin/projects/new" className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"><Plus className="h-4 w-4" />Nouveau projet</Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map(({ label, value, icon: Icon }) => <article key={label} className="rounded-xl border border-border bg-card p-5"><div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">{label}</span><Icon className="h-5 w-5 text-primary" /></div><p className="mt-4 text-3xl font-bold">{value}</p></article>)}
      </div>
      <section className="mt-8 rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-5"><div><h2 className="font-semibold">Modifications récentes</h2><p className="mt-1 text-sm text-muted-foreground">Les derniers projets mis à jour.</p></div><Link href="/admin/projects" className="flex items-center gap-1 text-sm text-primary">Tout voir<ArrowUpRight className="h-4 w-4" /></Link></div>
        <div className="divide-y divide-border">{projects.slice(0, 5).map((project) => <Link key={project.id} href={`/admin/projects/${project.id}/edit`} className="flex items-center justify-between gap-4 p-5 transition hover:bg-secondary/40"><div><p className="font-medium">{project.title}</p><p className="mt-1 text-xs text-muted-foreground">{project.tags.join(" · ")}</p></div><span className="text-xs text-muted-foreground">{project.updatedAt.toLocaleDateString("fr-FR")}</span></Link>)}{projects.length === 0 && <p className="p-8 text-center text-sm text-muted-foreground">Aucun projet pour le moment.</p>}</div>
      </section>
    </>
  )
}
