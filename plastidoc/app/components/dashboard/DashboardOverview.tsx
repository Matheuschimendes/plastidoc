"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCheck, ChevronRight,
  ClipboardCheck, ClipboardList, FileClock, FilePlus2, FileText, Plus,
  Search, SearchX, Settings2, Stethoscope, Users, X,
} from "lucide-react";
import { demoDescriptions, formatDescriptionDate, formatDescriptionTime } from "@/lib/demo-descriptions";
import { surgeryOptions } from "@/lib/surgeries";
import styles from "./dashboard.module.css";

type StatusFilter = "Todas" | "Finalizada" | "Rascunho";

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "Todas", label: "Todas" },
  { value: "Finalizada", label: "Finalizadas" },
  { value: "Rascunho", label: "Rascunhos" },
];

const shortcuts = [
  { title: "Cirurgias", description: "Procedimentos e modelos", href: "/admin/surgeries", icon: Stethoscope },
  { title: "Perguntas", description: "Etapas de cada descrição", href: "/admin/questions", icon: ClipboardList },
  { title: "Médicos", description: "Equipe e acessos", href: "/admin/users", icon: Users },
  { title: "Configurações", description: "Preferências da plataforma", href: "/admin/settings", icon: Settings2 },
];

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function DashboardOverview({ dayLabel }: { dayLabel: string }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("Todas");
  const finalized = demoDescriptions.filter((item) => item.status === "Finalizada").length;
  const drafts = demoDescriptions.filter((item) => item.status === "Rascunho").length;
  const filtered = demoDescriptions.filter((item) =>
    (status === "Todas" || item.status === status) && normalize(item.title).includes(normalize(query)),
  );

  function filterFromSummary(value: StatusFilter) {
    setStatus(value);
    setQuery("");
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.pageHeading}>
        <div><span className={styles.eyebrow}>BOM TER VOCÊ POR AQUI</span><h1>Olá, Dr. Gabriel<span>.</span></h1><p>Uma visão simples dos seus registros cirúrgicos.</p></div>
        <div className={styles.today}><CalendarDays size={15} aria-hidden="true" /><span>{dayLabel}</span></div>
      </div>

      <section className={styles.stats} aria-label="Resumo dos registros de demonstração">
        <button type="button" className={styles.stat} onClick={() => filterFromSummary("Todas")} aria-label="Mostrar todas as descrições" aria-pressed={status === "Todas"}>
          <div className={styles.statTop}><span>Total de descrições</span><FileText size={17} aria-hidden="true" /></div><strong>{demoDescriptions.length.toString().padStart(2, "0")}</strong><span className={styles.statFoot}>Registros no histórico<ArrowUpRight size={13} aria-hidden="true" /></span>
        </button>
        <button type="button" className={`${styles.stat} ${styles.completedStat}`} onClick={() => filterFromSummary("Finalizada")} aria-label="Mostrar descrições finalizadas" aria-pressed={status === "Finalizada"}>
          <div className={styles.statTop}><span>Finalizadas</span><CheckCheck size={17} aria-hidden="true" /></div><strong>{finalized.toString().padStart(2, "0")}</strong><span className={styles.statFoot}><span className={styles.statusDot} />Registros concluídos<ArrowUpRight size={13} aria-hidden="true" /></span>
        </button>
        <button type="button" className={`${styles.stat} ${styles.draftStat}`} onClick={() => filterFromSummary("Rascunho")} aria-label="Mostrar rascunhos" aria-pressed={status === "Rascunho"}>
          <div className={styles.statTop}><span>Rascunhos</span><FileClock size={17} aria-hidden="true" /></div><strong>{drafts.toString().padStart(2, "0")}</strong><span className={styles.statFoot}><span className={styles.statusDot} />Aguardando finalização<ArrowUpRight size={13} aria-hidden="true" /></span>
        </button>
        <Link href="/descriptions/new" className={styles.stat} aria-label="Explorar procedimentos para uma nova descrição">
          <div className={styles.statTop}><span>Procedimentos</span><Stethoscope size={17} aria-hidden="true" /></div><strong>{surgeryOptions.length.toString().padStart(2, "0")}</strong><span className={styles.statFoot}>Opções no fluxo de criação<ArrowUpRight size={13} aria-hidden="true" /></span>
        </Link>
      </section>

      <section className={styles.startCard} aria-labelledby="start-title">
        <div className={styles.startCopy}>
          <span className={styles.startIcon}><FilePlus2 size={23} strokeWidth={1.5} aria-hidden="true" /></span>
          <div><span className={styles.smallLabel}>MENOS PREENCHIMENTO. MAIS CLAREZA.</span><h2 id="start-title">Seu próximo registro começa aqui.</h2><p>Organize os detalhes do procedimento em um fluxo guiado.</p></div>
        </div>
        <Link href="/descriptions/new" className={styles.primaryButton}><Plus size={16} aria-hidden="true" />Nova descrição<ArrowUpRight size={16} aria-hidden="true" /></Link>
        <div className={styles.startSteps}><span><span>01</span>Escolha o procedimento</span><ChevronRight size={12} aria-hidden="true" /><span><span>02</span>Personalize os detalhes</span><ChevronRight size={12} aria-hidden="true" /><span><span>03</span>Revise e finalize</span></div>
      </section>

      <div className={styles.contentGrid}>
        <section id="recentes" className={styles.recentCard} aria-labelledby="recent-title">
          <div className={styles.sectionHeader}><div><h2 id="recent-title">Descrições recentes</h2><p>Encontre o registro que você precisa.</p></div><Link href="/descriptions" className={styles.subtleLink}>Ver histórico<ArrowRight size={14} aria-hidden="true" /></Link></div>
          <div className={styles.filters}>
            <div className={styles.statusFilters} role="group" aria-label="Filtrar descrições por status">
              {statusOptions.map((option) => <button key={option.value} type="button" aria-pressed={status === option.value} onClick={() => setStatus(option.value)}>{option.label}</button>)}
            </div>
            <div className={styles.searchField}><Search size={18} aria-hidden="true" /><label className="sr-only" htmlFor="dashboard-search">Buscar descrição por procedimento</label><input id="dashboard-search" type="search" placeholder="Buscar procedimento…" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" onClick={() => setQuery("")} aria-label="Limpar busca"><X size={18} aria-hidden="true" /></button>}</div>
          </div>
          {filtered.length ? (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <caption className="sr-only">Descrições de demonstração, ordenadas da mais recente para a mais antiga</caption>
                <thead><tr><th scope="col">PROCEDIMENTO</th><th scope="col" className={styles.dateColumn}>CRIADA EM</th><th scope="col">STATUS</th><th scope="col"><span className="sr-only">Abrir descrição</span></th></tr></thead>
                <tbody>{filtered.map((item) => <tr key={item.id}>
                  <td><div className={styles.procedureCell}><span className={`${styles.documentIcon} ${item.status === "Rascunho" ? styles.draftIcon : ""}`}><FileText size={17} strokeWidth={1.5} aria-hidden="true" /></span><div><Link href={`/descriptions/${item.id}`} className={styles.procedureTitle}>{item.title}</Link><span className={styles.procedureMeta}>PD-{item.id.padStart(3, "0")}<span className={styles.mobileDate}> · {formatDescriptionDate(item.createdAt)}</span></span></div></div></td>
                  <td className={styles.dateColumn}><time dateTime={item.createdAt}>{formatDescriptionDate(item.createdAt)}<span>{formatDescriptionTime(item.createdAt)}</span></time></td>
                  <td><span className={`${styles.statusBadge} ${item.status === "Rascunho" ? styles.draftBadge : styles.finalizedBadge}`}><span />{item.status}</span></td>
                  <td className={styles.rowAction}><Link href={`/descriptions/${item.id}`} aria-label={`Abrir descrição: ${item.title}`}><ArrowUpRight size={16} aria-hidden="true" /></Link></td>
                </tr>)}</tbody>
              </table>
              <ul className={styles.mobileDescriptions} aria-label="Descrições recentes">
                {filtered.map((item) => (
                  <li key={item.id}>
                    <Link href={`/descriptions/${item.id}`} aria-label={`Abrir descrição: ${item.title}`} className={styles.mobileRecord}>
                      <span className={styles.mobileDocumentIcon}><FileText size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                      <div className={styles.mobileRecordContent}>
                        <div className={styles.mobileRecordTitle}><strong>{item.title}</strong><ArrowUpRight size={18} aria-hidden="true" /></div>
                        <span className={styles.mobileRecordMeta}>PD-{item.id.padStart(3, "0")} · {formatDescriptionDate(item.createdAt)} · {formatDescriptionTime(item.createdAt)}</span>
                        <span className={`${styles.statusBadge} ${item.status === "Rascunho" ? styles.draftBadge : styles.finalizedBadge}`}><span />{item.status}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className={styles.emptyState}><SearchX size={28} strokeWidth={1.3} aria-hidden="true" /><h3>Nenhuma descrição encontrada</h3><p>Experimente outro termo ou selecione um status diferente.</p><button type="button" onClick={() => filterFromSummary("Todas")}>Limpar filtros<ArrowRight size={13} aria-hidden="true" /></button></div>
          )}
          <div className={styles.tableFooter}><span aria-live="polite">{filtered.length} {filtered.length === 1 ? "descrição exibida" : "descrições exibidas"}</span><span>Registros de exemplo</span></div>
        </section>

        <aside className={styles.rightColumn} aria-label="Atalhos e orientações">
          <section className={styles.shortcuts} aria-labelledby="shortcuts-title"><div className={styles.sectionHeader}><div><h2 id="shortcuts-title">Acesso rápido</h2><p>Seu espaço, do seu jeito.</p></div><ArrowUpRight size={17} aria-hidden="true" /></div><div className={styles.shortcutList}>{shortcuts.map(({ title, description, href, icon: Icon }) => <Link key={href} href={href}><span className={styles.shortcutIcon}><Icon size={17} strokeWidth={1.5} aria-hidden="true" /></span><div><strong>{title}</strong><span>{description}</span></div><ChevronRight size={14} aria-hidden="true" /></Link>)}</div></section>
          <div className={styles.reviewNote}><ClipboardCheck size={23} strokeWidth={1.5} aria-hidden="true" /><div><h3>O olhar final é sempre seu.</h3><p>Confira cada detalhe da descrição antes de finalizar o registro.</p></div><Check size={15} aria-hidden="true" /></div>
        </aside>
      </div>
      <p className={styles.demoNote}><span />Ambiente de demonstração. Os indicadores e registros apresentados são exemplos.</p>
    </div>
  );
}
