"use client";

import { useActionState } from "react";
import Image from "next/image";
import { Lock } from "lucide-react";
import { loginAction } from "./actions";

export function LoginForm() {
  const [error, formAction, pending] = useActionState(loginAction, null);
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-navy-950 px-4">
      <form
        action={formAction}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-navy-900 p-8 shadow-2xl"
      >
        <Image
          src="/images/logo/willbric-logo-light.png"
          alt="Willbric Construction"
          width={160}
          height={60}
          className="mx-auto mb-6 h-auto w-40"
        />
        <h1 className="mb-1 text-center text-lg font-semibold text-white">Espace administration</h1>
        <p className="mb-6 text-center text-sm text-white/60">Gestion des photos du site</p>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gold-400" htmlFor="password">
          Mot de passe
        </label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className="w-full rounded-lg border border-white/15 bg-navy-950 py-3 pl-10 pr-3 text-white outline-none focus:border-gold-500"
          />
        </div>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-lg bg-gold-500 py-3 text-sm font-semibold text-navy-950 transition hover:bg-gold-400 disabled:opacity-60"
        >
          {pending ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
