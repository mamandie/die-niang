export interface AdministratorEntity {
  id: string
  email: string
  name: string
  role: "OWNER" | "EDITOR"
}

export interface AdministratorWithPassword extends AdministratorEntity {
  passwordHash: string
  active: boolean
}

