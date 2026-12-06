"use client"

import { Trash2 } from "lucide-react"
import { deleteProjectAction } from "@/modules/projects/presentation/actions"

export function DeleteProjectButton({ projectId, title }: { projectId: string; title: string }) {
  return (
    <form action={deleteProjectAction} onSubmit={(event) => {
      if (!window.confirm(`Supprimer définitivement « ${title} » ?`)) event.preventDefault()
    }}>
      <input type="hidden" name="projectId" value={projectId} />
      <button aria-label={`Supprimer ${title}`} className="rounded-md border border-border p-2 text-muted-foreground transition hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive">
        <Trash2 className="h-4 w-4" />
      </button>
    </form>
  )
}

