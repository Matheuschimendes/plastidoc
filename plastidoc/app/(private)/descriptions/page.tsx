import Link from "next/link";
import { demoDescriptions, formatDescriptionDate, formatDescriptionTime } from "@/lib/demo-descriptions";
import { ArrowUpRight, Calendar, Search } from "lucide-react";

import { Input } from "@/app/components/ui/input";

const descriptions = demoDescriptions.map((item) => ({
  ...item,
  date: `${formatDescriptionDate(item.createdAt)} • ${formatDescriptionTime(item.createdAt)}`,
}));

export default function DescriptionsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--primary-dark)]">
          Minhas descrições
        </h1>

        <p className="mt-2 text-[var(--muted)]">
          Consulte descrições criadas somente pelo médico logado.
        </p>
      </div>

      <div className="mb-5 grid gap-4 md:grid-cols-[1fr_220px_220px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />

          <Input
            placeholder="Buscar descrição..."
            className="h-12 rounded-xl border-[var(--border)] pl-11"
          />
        </div>

        <button className="flex h-12 items-center justify-between rounded-xl border border-[var(--border)] bg-white px-4 text-sm font-semibold text-[var(--primary-dark)]">
          Todos os status
          <span className="text-[var(--muted)]">⌄</span>
        </button>

        <button className="flex h-12 items-center justify-between rounded-xl border border-[var(--border)] bg-white px-4 text-sm font-semibold text-[var(--primary-dark)]">
          <span className="flex items-center gap-2">
            <Calendar size={16} />
            Mais recente
          </span>
          <span className="text-[var(--muted)]">⌄</span>
        </button>
      </div>

      <div className="space-y-4">
        {descriptions.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-white px-4 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div>
              <h3 className="font-bold text-[var(--primary-dark)]">
                <Link href={`/descriptions/${item.id}`}>{item.title}</Link>
              </h3>

              <p className="mt-1 text-sm text-[var(--muted)]">
                {item.date}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-6">
              <span
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                  item.status === "Finalizada"
                    ? "bg-green-100 text-green-700"
                    : "bg-purple-100 text-[var(--brand)]"
                }`}
              >
                {item.status}
              </span>

              <Link href={`/descriptions/${item.id}`} aria-label={`Abrir descrição: ${item.title}`} className="flex size-11 shrink-0 items-center justify-center rounded-lg text-brand transition hover:bg-brand-light">
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}