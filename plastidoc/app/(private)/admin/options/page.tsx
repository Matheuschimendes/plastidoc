import { Edit, ListChecks, Plus, Search, Trash2 } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

const options = [
  {
    id: "1",
    question: "Técnica utilizada",
    label: "Plano subglandular",
    text: "A prótese foi posicionada em plano subglandular, com dissecção da loja e hemostasia rigorosa.",
    status: "Ativa",
  },
  {
    id: "2",
    question: "Técnica utilizada",
    label: "Dual Plane",
    text: "A prótese foi posicionada em técnica Dual Plane.",
    status: "Ativa",
  },
  {
    id: "3",
    question: "Solução aplicada",
    label: "Solução de Klein",
    text: "Foi realizada infiltração com solução de Klein.",
    status: "Ativa",
  },
];

export default function AdminOptionsPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--primary-dark)]">
            Opções
          </h1>

          <p className="mt-2 text-[var(--muted)]">
            Gerencie os botões e textos gerados em cada etapa.
          </p>
        </div>

        <Button className="rounded-xl bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]">
          <Plus size={16} className="mr-2" />
          Nova opção
        </Button>
      </header>

      <Card className="rounded-2xl border-[var(--border)] bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--primary-dark)]">
            Opções cadastradas
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="mb-6 grid gap-4 md:grid-cols-[1fr_240px]">
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4">
              <Search size={18} className="text-[var(--muted)]" />

              <Input
                placeholder="Buscar opção..."
                className="border-0 shadow-none focus-visible:ring-0"
              />
            </div>

            <button className="flex h-12 items-center justify-between rounded-xl border border-[var(--border)] bg-white px-4 text-sm font-semibold text-[var(--primary-dark)]">
              Todas as perguntas
              <span className="text-[var(--muted)]">⌄</span>
            </button>
          </div>

          <div className="space-y-3">
            {options.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--border)] p-5"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-light)]">
                      <ListChecks size={22} className="text-[var(--brand)]" />
                    </div>

                    <div>
                      <h3 className="font-bold text-[var(--primary-dark)]">
                        {item.label}
                      </h3>

                      <p className="mt-1 text-sm text-[var(--muted)]">
                        Pergunta: {item.question}
                      </p>

                      <p className="mt-4 max-w-3xl rounded-xl bg-[var(--brand-light)] p-4 text-sm leading-6 text-[var(--muted)]">
                        {item.text}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {item.status}
                    </span>

                    <Button variant="outline" size="icon" className="rounded-xl">
                      <Edit size={16} />
                    </Button>

                    <Button variant="outline" size="icon" className="rounded-xl">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}