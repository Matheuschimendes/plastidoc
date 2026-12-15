import { Mail, Phone, Save, ShieldCheck, UserRound } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[var(--primary-dark)]">
          Perfil
        </h1>

        <p className="mt-2 text-[var(--muted)]">
          Gerencie seus dados profissionais e segurança de acesso.
        </p>
      </header>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
          <CardContent className="flex flex-col items-center p-8 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--brand-light)]">
              <UserRound size={42} className="text-[var(--brand)]" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[var(--primary-dark)]">
              Dr. Gabriel Almeida
            </h2>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Cirurgião Plástico
            </p>

            <div className="mt-6 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              Conta ativa
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-[var(--primary-dark)]">
              Dados profissionais
            </CardTitle>
          </CardHeader>

          <CardContent className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--primary-dark)]">
                Nome completo
              </label>
              <Input defaultValue="Dr. Gabriel Almeida" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--primary-dark)]">
                CRM
              </label>
              <Input defaultValue="CRM/SP 123456" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--primary-dark)]">
                E-mail
              </label>
              <Input defaultValue="gabriel@email.com" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--primary-dark)]">
                Telefone
              </label>
              <Input defaultValue="(11) 99999-9999" />
            </div>

            <div className="md:col-span-2">
              <Button className="rounded-xl bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]">
                <Save size={16} className="mr-2" />
                Salvar alterações
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--primary-dark)]">
            Segurança da conta
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] p-5">
            <Mail size={22} className="text-[var(--brand)]" />
            <h3 className="mt-4 font-bold text-[var(--primary-dark)]">
              E-mail verificado
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Seu e-mail está confirmado.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] p-5">
            <Phone size={22} className="text-[var(--brand)]" />
            <h3 className="mt-4 font-bold text-[var(--primary-dark)]">
              Dispositivo cadastrado
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Acesso protegido por dispositivo.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] p-5">
            <ShieldCheck size={22} className="text-[var(--brand)]" />
            <h3 className="mt-4 font-bold text-[var(--primary-dark)]">
              2FA ativo
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Autenticação em duas etapas habilitada.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}