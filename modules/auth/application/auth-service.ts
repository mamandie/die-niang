import { createHash, randomBytes } from "node:crypto"
import type { AuthRepository } from "./auth-repository"
import { verifyPassword } from "../infrastructure/password-hasher"

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000

export function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

export class AuthService {
  constructor(private readonly repository: AuthRepository) {}

  async login(email: string, password: string) {
    const administrator = await this.repository.findAdministratorByEmail(email.toLowerCase())
    if (!administrator?.active) return null
    if (!(await verifyPassword(password, administrator.passwordHash))) return null

    const token = randomBytes(32).toString("base64url")
    const expiresAt = new Date(Date.now() + SESSION_DURATION_MS)
    await this.repository.createSession(administrator.id, hashSessionToken(token), expiresAt)
    return { token, expiresAt }
  }

  getAdministrator(token: string) {
    return this.repository.findAdministratorBySession(hashSessionToken(token))
  }

  logout(token: string) {
    return this.repository.deleteSession(hashSessionToken(token))
  }
}

