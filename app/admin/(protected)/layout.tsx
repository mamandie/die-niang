import { AdminShell } from "@/components/admin/admin-shell"
import { requireAdministrator } from "@/modules/auth"

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const administrator = await requireAdministrator()
  return <AdminShell administrator={administrator}>{children}</AdminShell>
}

