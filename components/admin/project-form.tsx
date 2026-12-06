"use client"

import Link from "next/link"
import { useActionState } from "react"
import type { ProjectEntity } from "@/modules/projects"
import { saveProjectAction } from "@/modules/projects/presentation/actions"
import { SubmitButton } from "./submit-button"

const inputClass = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition focus:ring-2 focus:ring-ring"
const textareaClass = "min-h-32 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-ring"

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null
  return <p className="text-xs text-destructive">{errors[0]}</p>
}

export function ProjectForm({ project }: { project?: ProjectEntity }) {
  const [state, action] = useActionState(saveProjectAction, {})
  return (
    <form action={action} className="space-y-6">
      {project && <input type="hidden" name="projectId" value={project.id} />}
      {state.error && <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{state.error}</div>}

      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <h2 className="font-semibold">Informations principales</h2>
        <p className="mt-1 text-sm text-muted-foreground">Le titre, l’identifiant public et les descriptions bilingues.</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <label className="space-y-2"><span className="text-sm font-medium">Titre *</span><input className={inputClass} name="title" defaultValue={project?.title} required /><FieldError errors={state.fieldErrors?.title} /></label>
          <label className="space-y-2"><span className="text-sm font-medium">Slug</span><input className={inputClass} name="slug" defaultValue={project?.slug} placeholder="généré depuis le titre" /><FieldError errors={state.fieldErrors?.slug} /></label>
          <label className="space-y-2 md:col-span-2"><span className="text-sm font-medium">Description française *</span><textarea className={textareaClass} name="descriptionFr" defaultValue={project?.description.fr} required /><FieldError errors={state.fieldErrors?.descriptionFr} /></label>
          <label className="space-y-2 md:col-span-2"><span className="text-sm font-medium">Description anglaise *</span><textarea className={textareaClass} name="descriptionEn" defaultValue={project?.description.en} required /><FieldError errors={state.fieldErrors?.descriptionEn} /></label>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <h2 className="font-semibold">Média et liens</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <label className="space-y-2 md:col-span-2"><span className="text-sm font-medium">Image</span><input className={inputClass} name="imageUrl" defaultValue={project?.image} placeholder="/project-image.png ou URL Vercel Blob" /></label>
          <label className="space-y-2"><span className="text-sm font-medium">Démonstration</span><input className={inputClass} type="url" name="demoUrl" defaultValue={project?.demoUrl} placeholder="https://…" /><FieldError errors={state.fieldErrors?.demoUrl} /></label>
          <label className="space-y-2"><span className="text-sm font-medium">Dépôt GitHub</span><input className={inputClass} type="url" name="repositoryUrl" defaultValue={project?.repoUrl} placeholder="https://github.com/…" /><FieldError errors={state.fieldErrors?.repositoryUrl} /></label>
          <label className="space-y-2 md:col-span-2"><span className="text-sm font-medium">Technologies *</span><input className={inputClass} name="tags" defaultValue={project?.tags.join(", ")} placeholder="Next.js, TypeScript, PostgreSQL" required /><FieldError errors={state.fieldErrors?.tags} /></label>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <h2 className="font-semibold">Publication</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <label className="space-y-2"><span className="text-sm font-medium">Statut</span><select className={inputClass} name="status" defaultValue={project?.status || "DRAFT"}><option value="DRAFT">Brouillon</option><option value="PUBLISHED">Publié</option><option value="ARCHIVED">Archivé</option></select></label>
          <label className="space-y-2"><span className="text-sm font-medium">Ordre d’affichage</span><input className={inputClass} type="number" min="0" name="displayOrder" defaultValue={project?.displayOrder ?? 0} /></label>
          <label className="mt-7 flex h-10 items-center gap-3 rounded-md border border-input px-3"><input type="checkbox" name="featured" defaultChecked={project?.featured} className="h-4 w-4 accent-primary" /><span className="text-sm font-medium">Mettre en vedette</span></label>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3">
        <Link href="/admin/projects" className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground">Annuler</Link>
        <SubmitButton>{project ? "Enregistrer les modifications" : "Créer le projet"}</SubmitButton>
      </div>
    </form>
  )
}

