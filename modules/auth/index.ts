import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { AuthService } from "./application/auth-service"
import { PrismaAuthRepository } from "./infrastructure/prisma-auth-repository"
import { SESSION_COOKIE } from "./domain/session"

export { SESSION_COOKIE } from "./domain/session"
export const authService = new AuthService(new PrismaAuthRepository())

export async function getCurrentAdministrator() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return null
  return authService.getAdministrator(token)
}

export async function requireAdministrator() {
  const administrator = await getCurrentAdministrator()
  if (!administrator) redirect("/admin/login")
  return administrator
}
