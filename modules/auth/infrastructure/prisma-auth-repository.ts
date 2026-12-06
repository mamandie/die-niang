import { getPrisma } from "@/modules/shared/infrastructure/database/prisma"
import type { AuthRepository } from "../application/auth-repository"

export class PrismaAuthRepository implements AuthRepository {
  async findAdministratorByEmail(email: string) {
    const admin = await getPrisma().administrator.findUnique({ where: { email } })
    if (!admin) return null
    return {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
      passwordHash: admin.passwordHash,
      active: admin.active,
    }
  }

  async createSession(administratorId: string, tokenHash: string, expiresAt: Date) {
    await getPrisma().adminSession.create({
      data: { administratorId, tokenHash, expiresAt },
    })
  }

  async findAdministratorBySession(tokenHash: string) {
    const session = await getPrisma().adminSession.findFirst({
      where: { tokenHash, expiresAt: { gt: new Date() }, administrator: { active: true } },
      include: { administrator: true },
    })
    if (!session) return null
    const { administrator } = session
    return {
      id: administrator.id,
      email: administrator.email,
      name: administrator.name,
      role: administrator.role,
    }
  }

  async deleteSession(tokenHash: string) {
    await getPrisma().adminSession.deleteMany({ where: { tokenHash } })
  }
}

