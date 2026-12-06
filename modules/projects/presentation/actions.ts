"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { requireAdministrator } from "@/modules/auth"
import { projectService } from "@/modules/projects"
import { projectFormSchema } from "../application/project-schema"

export interface ProjectFormState {
  error?: string
  fieldErrors?: Record<string, string[] | undefined>
}

export async function saveProjectAction(
  _state: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAdministrator()
  const parsed = projectFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    descriptionFr: formData.get("descriptionFr"),
    descriptionEn: formData.get("descriptionEn"),
    tags: formData.get("tags"),
    imageUrl: formData.get("imageUrl"),
    demoUrl: formData.get("demoUrl"),
    repositoryUrl: formData.get("repositoryUrl"),
    featured: formData.get("featured") === "on",
    status: formData.get("status"),
    displayOrder: formData.get("displayOrder"),
  })

  if (!parsed.success) {
    return { error: "Certains champs sont invalides.", fieldErrors: parsed.error.flatten().fieldErrors }
  }

  try {
    await projectService.save(parsed.data, String(formData.get("projectId") || "") || undefined)
  } catch (error) {
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return { error: "Ce slug est déjà utilisé par un autre projet." }
    }
    return { error: "Le projet n’a pas pu être enregistré." }
  }

  revalidatePath("/")
  revalidatePath("/admin")
  revalidatePath("/admin/projects")
  redirect("/admin/projects?saved=1")
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdministrator()
  const id = String(formData.get("projectId") || "")
  if (id) await projectService.remove(id)
  revalidatePath("/")
  revalidatePath("/admin")
  revalidatePath("/admin/projects")
}

