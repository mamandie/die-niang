"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { z } from "zod"
import { authService, SESSION_COOKIE } from "@/modules/auth"

export interface LoginState {
  error?: string
}

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
})

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })
  if (!parsed.success) return { error: "Renseigne un email et un mot de passe valides." }

  try {
    const session = await authService.login(parsed.data.email, parsed.data.password)
    if (!session) return { error: "Identifiants incorrects." }

    ;(await cookies()).set(SESSION_COOKIE, session.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: session.expiresAt,
    })
  } catch {
    return { error: "Connexion à la base impossible. Vérifie que PostgreSQL est démarré." }
  }

  redirect("/admin")
}

export async function logoutAction() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (token) await authService.logout(token)
  cookieStore.delete(SESSION_COOKIE)
  redirect("/admin/login")
}

