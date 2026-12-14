import { Edit, Plus, Search, ShieldCheck, Trash2, UserRound } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

const users = [
  {
    id: "1",
    name: "Dr. Gabriel Almeida",
    email: "gabriel@email.com",
    role: "Administrador",
    status: "Ativo",
    twoFactor: true,
  },
  {
    id: "2",
    name: "Dra. Marina Costa",
    email: "marina@email.com",
    role: "Médico",
    status: "Ativo",
    twoFactor: true,
  },
  {
    id: "3",
    name: "Dr. Rafael Lima",
    email: "rafael@email.com",
    role: "Médico",
    status: "Pendente",
    twoFactor: false,
  },
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--primary-dark)]">
            Médicos
          </h1>

          <p className="mt-2 text-[var(--muted)]">
            Gerencie usuários, permissões e segurança de acesso.
          </p>
        </div>

        <Button className="rounded-xl bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]">
          <Plus size={16} className="mr-2" />
          Novo médico
        </Button>
      </header>

      <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--primary-dark)]">
            Usuários cadastrados
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="mb-6 grid gap-4 md:grid-cols-[1fr_220px]">
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4">
              <Search size={18} className="text-[var(--muted)]" />

              <Input
                placeholder="Buscar médico..."
                className="border-0 shadow-none focus-visible:ring-0"
              />
            </div>

            <button className="flex h-12 items-center justify-between rounded-xl border border-[var(--border)] bg-white px-4 text-sm font-semibold text-[var(--primary-dark)]">
              Todos os perfis
              <span className="text-[var(--muted)]">⌄</span>
            </button>
          </div>

          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] p-5 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-light)]">
                    <UserRound size={22} className="text-[var(--brand)]" />
                  </div>

                  <div>
                    <h3 className="font-bold text-[var(--primary-dark)]">
                      {user.name}
                    </h3>

                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-[var(--brand)]">
                    {user.role}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      user.status === "Ativo"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {user.status}
                  </span>

                  <span
                    className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      user.twoFactor
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    <ShieldCheck size={13} />
                    {user.twoFactor ? "2FA ativo" : "2FA pendente"}
                  </span>

                  <Button variant="outline" size="icon" className="rounded-xl">
                    <Edit size={16} />
                  </Button>

                  <Button variant="outline" size="icon" className="rounded-xl">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}