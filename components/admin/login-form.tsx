"use client"

import { useActionState } from "react"
import { LockKeyhole, Mail } from "lucide-react"
import { loginAction } from "@/modules/auth/presentation/actions"
import { SubmitButton } from "./submit-button"

export function LoginForm() {
  const [state, action] = useActionState(loginAction, {})
  return (
    <form action={action} className="mt-8 space-y-5">
      {state.error && (
        <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.error}
        </div>
      )}
      <label className="block space-y-2">
        <span className="text-sm font-medium">Adresse email</span>
        <span className="relative block">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <input name="email" type="email" autoComplete="email" required className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </span>
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-medium">Mot de passe</span>
        <span className="relative block">
          <LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <input name="password" type="password" autoComplete="current-password" required minLength={8} className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </span>
      </label>
      <SubmitButton pendingLabel="Connexion…">Se connecter</SubmitButton>
    </form>
  )
}

