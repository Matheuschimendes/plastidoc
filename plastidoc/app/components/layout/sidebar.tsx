"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, LogOut, Stethoscope, X } from "lucide-react";
import type { ReactNode } from "react";
import { Brand } from "@/app/components/brand";
import { logout } from "@/app/actions/auth";
import { adminNavigation, isNavigationActive, mainNavigation } from "./navigation";
import styles from "./app-shell.module.css";

export function Sidebar({ email, onNavigate, onClose }: { email?: string; onNavigate?: () => void; onClose?: () => void }) {
  const pathname = usePathname();

  function renderItems(items: typeof mainNavigation) {
    return items.map(({ title, href, icon: Icon }) => {
      const active = isNavigationActive(pathname, href);
      return <Link key={href} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={`${styles.navItem} ${active ? styles.navActive : ""}`}><Icon size={17} aria-hidden="true" /><span>{title}</span>{href === "/descriptions/new" && <ArrowUpRight size={13} className={styles.navArrow} aria-hidden="true" />}</Link>;
    });
  }

  return (
    <div className={styles.sidebarInner}>
      <div className={styles.sidebarBrand}>
        <Link href="/dashboard" onClick={onNavigate} aria-label="PlastiDoc — visão geral"><Brand light /></Link>
        {onClose && <button type="button" onClick={onClose} className={styles.closeMenu} aria-label="Fechar menu de navegação"><X size={17} aria-hidden="true" /></button>}
      </div>
      <div className={styles.workspaceLabel}><Stethoscope size={17} aria-hidden="true" /><div><strong>Seu espaço de trabalho</strong><span>Cirurgia plástica</span></div></div>
      <div className={styles.sidebarScroll}>
        <SidebarSection title="PRINCIPAL">{renderItems(mainNavigation)}</SidebarSection>
        <SidebarSection title="ADMINISTRAÇÃO">{renderItems(adminNavigation)}</SidebarSection>
      </div>
      <div className={styles.sidebarBottom}>
        <Link href="/profile" className={styles.accountLink} onClick={onNavigate}><span className={styles.accountAvatar}>GA</span><div className={styles.accountInfo}><strong>Dr. Gabriel</strong><span>{email}</span></div></Link>
        <form action={logout}><button type="submit" className={styles.logout}><LogOut size={14} aria-hidden="true" />Sair da conta</button></form>
      </div>
    </div>
  );
}

function SidebarSection({ title, children }: { title: string; children: ReactNode }) {
  return <div className={styles.navSection}><span className={styles.navLabel}>{title}</span><nav aria-label={title === "PRINCIPAL" ? "Navegação principal" : "Administração"}>{children}</nav></div>;
}
