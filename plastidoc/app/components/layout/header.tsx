"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { adminNavigation, isNavigationActive, mainNavigation } from "./navigation";
import styles from "./app-shell.module.css";

export function Header({ onOpenMenu, menuOpen }: { onOpenMenu: () => void; menuOpen: boolean }) {
  const pathname = usePathname();
  const current = [...mainNavigation, ...adminNavigation].find((item) => isNavigationActive(pathname, item.href));
  const title = current?.title ?? (pathname === "/profile" ? "Meu perfil" : "Administração");

  return (
    <header className={styles.header}>
      <div className={styles.headerLeading}>
        <button type="button" className={styles.menuButton} onClick={onOpenMenu} aria-label="Abrir menu de navegação" aria-expanded={menuOpen} aria-controls="app-navigation"><Menu size={18} aria-hidden="true" /></button>
        <div className={styles.breadcrumbs}><span>Área médica</span><ChevronRight size={12} aria-hidden="true" /><strong>{title}</strong></div>
      </div>
      <div className={styles.headerTrailing}>
        <span className={styles.demoBadge}><span />Demonstração</span>
        <Link href="/profile" className={styles.headerProfile} aria-label="Abrir meu perfil"><span className={styles.accountAvatar}>GA</span><span>Dr. Gabriel</span></Link>
      </div>
    </header>
  );
}
