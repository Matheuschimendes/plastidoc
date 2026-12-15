"use client";

import { useActionState, useState } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { login } from "@/app/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, { error: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="email" className="mb-2.5 block text-sm font-semibold text-primary-dark">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="seu@email.com"
          required
          maxLength={254}
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "login-error" : undefined}
          className="h-13 w-full rounded-xl border border-[var(--input-border)] bg-white px-4 text-sm transition placeholder:text-slate-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-2.5 block text-sm font-semibold text-primary-dark">
          Senha
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Digite sua senha"
            required
            maxLength={1024}
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? "login-error" : undefined}
            className="h-13 w-full rounded-xl border border-[var(--input-border)] bg-white pr-13 pl-4 text-sm transition placeholder:text-slate-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-1 flex w-11 items-center justify-center rounded-lg text-muted hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
      </div>
      {state.error && (
        <p id="login-error" role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? <><LoaderCircle size={18} className="animate-spin" />Entrando…</> : <>Entrar na plataforma<ArrowRight size={18} /></>}
      </button>
    </form>
  );
}
