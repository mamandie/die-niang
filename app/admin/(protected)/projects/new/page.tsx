import { ProjectForm } from "@/components/admin/project-form"

export default function NewProjectPage() {
  return <><div className="mb-8"><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Projets</p><h1 className="mt-2 text-3xl font-bold">Nouveau projet</h1><p className="mt-2 text-sm text-muted-foreground">Commence en brouillon, puis publie quand tout est prêt.</p></div><ProjectForm /></>
}

