import type { AdministratorEntity, AdministratorWithPassword } from "../domain/administrator"

export interface AuthRepository {
  findAdministratorByEmail(email: string): Promise<AdministratorWithPassword | null>
  createSession(administratorId: string, tokenHash: string, expiresAt: Date): Promise<void>
  findAdministratorBySession(tokenHash: string): Promise<AdministratorEntity | null>
  deleteSession(tokenHash: string): Promise<void>
}

