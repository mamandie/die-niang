import type { ProjectStatus } from "@/modules/projects"

const styles: Record<ProjectStatus, string> = {
  PUBLISHED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  DRAFT: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  ARCHIVED: "border-border bg-secondary text-muted-foreground",
}
const labels: Record<ProjectStatus, string> = { PUBLISHED: "Publié", DRAFT: "Brouillon", ARCHIVED: "Archivé" }

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status]}`}>{labels[status]}</span>
}

