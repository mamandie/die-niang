import { redirect } from "next/navigation"
import { ShieldCheck } from "lucide-react"
import { getCurrentAdministrator } from "@/modules/auth"
import { LoginForm } from "@/components/admin/login-form"

export default async function AdminLoginPage() {
  if (await getCurrentAdministrator()) redirect("/admin")
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <section className="relative w-full max-w-md rounded-2xl border border-border bg-card/90 p-7 shadow-2xl backdrop-blur md:p-9">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground"><ShieldCheck className="h-5 w-5" /></div>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-primary">Espace sécurisé</p>
        <h1 className="mt-2 text-2xl font-bold">Administration</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Connecte-toi pour gérer les projets publiés sur ton portfolio.</p>
        <LoginForm />
      </section>
    </main>
  )
}

