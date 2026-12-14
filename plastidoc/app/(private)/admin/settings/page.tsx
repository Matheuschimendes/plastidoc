import { Lock, Save, ShieldCheck, Settings } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[var(--primary-dark)]">
          Configurações
        </h1>

        <p className="mt-2 text-[var(--muted)]">
          Ajustes gerais, segurança e permissões do PlastiDoc.
        </p>
      </header>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-[var(--primary-dark)]">
              <Settings size={20} className="text-[var(--brand)]" />
              Dados do sistema
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--primary-dark)]">
                Nome do sistema
              </label>
              <Input defaultValue="PlastiDoc" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--primary-dark)]">
                Nome da clínica
              </label>
              <Input placeholder="Ex: Clínica PlastiDoc" />
            </div>

            <Button className="rounded-xl bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]">
              <Save size={16} className="mr-2" />
              Salvar configurações
            </Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-[var(--primary-dark)]">
              <ShieldCheck size={20} className="text-[var(--brand)]" />
              Segurança
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-[var(--border)] p-5">
              <h3 className="font-bold text-[var(--primary-dark)]">
                Autenticação em duas etapas
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Exigir 2FA para todos os médicos.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] p-5">
              <h3 className="font-bold text-[var(--primary-dark)]">
                Sessões por dispositivo
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Bloquear compartilhamento de conta entre dispositivos.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] p-5">
              <Lock size={20} className="text-[var(--brand)]" />
              <h3 className="mt-3 font-bold text-[var(--primary-dark)]">
                Privacidade por médico
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Cada médico visualiza apenas suas próprias descrições.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}