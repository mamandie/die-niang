import Link from "next/link"
import { FolderKanban, LayoutDashboard, LogOut, PanelLeft, UserRound } from "lucide-react"
import { logoutAction } from "@/modules/auth/presentation/actions"
import type { AdministratorEntity } from "@/modules/auth/domain/administrator"

const links = [
  { href: "/admin", label: "Vue d’ensemble", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projets", icon: FolderKanban },
]

export function AdminShell({ administrator, children }: {
  administrator: AdministratorEntity
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-border bg-card md:flex md:flex-col">
        <Link href="/" className="flex h-20 items-center gap-3 border-b border-border px-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-primary-foreground">DN</span>
          <span>
            <span className="block font-mono text-sm font-bold">Portfolio</span>
            <span className="block text-xs text-muted-foreground">Administration</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-1 p-4">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground">
              <Icon className="h-4 w-4" />{label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border p-4">
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-secondary/60 p-3">
            <UserRound className="h-5 w-5 text-primary" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{administrator.name}</p>
              <p className="truncate text-xs text-muted-foreground">{administrator.email}</p>
            </div>
          </div>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive">
              <LogOut className="h-4 w-4" />Déconnexion
            </button>
          </form>
        </div>
      </aside>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur md:hidden">
        <Link href="/admin" className="flex items-center gap-2 font-mono text-sm font-bold"><PanelLeft className="h-5 w-5" />Administration</Link>
        <div className="flex gap-2">
          {links.map(({ href, icon: Icon }) => <Link key={href} href={href} className="rounded-md border border-border p-2"><Icon className="h-4 w-4" /></Link>)}
        </div>
      </header>
      <main className="md:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">{children}</div>
      </main>
    </div>
  )
}

