"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";
import styles from "./app-shell.module.css";

const DESKTOP_NAVIGATION = "(min-width: 1200px) and (hover: hover) and (pointer: fine)";

export function AppShell({ children, email }: { children: ReactNode; email?: string }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia(DESKTOP_NAVIGATION);
    function onLayoutChange() {
      if (desktop.matches) drawer.current?.close();
    }
    desktop.addEventListener("change", onLayoutChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onLayoutChange);
    };
  }, [menuOpen]);

  function openMenu() {
    drawer.current?.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    drawer.current?.close();
  }

  return (
    <div className={styles.shell}>
      <a href="#main-content" className={styles.skipLink}>Ir para o conteúdo</a>
      <aside className={styles.desktopSidebar} aria-label="Menu lateral">
        <Sidebar email={email} />
      </aside>
      <dialog
        ref={drawer}
        id="app-navigation"
        aria-label="Menu de navegação"
        className={styles.mobileDialog}
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <Sidebar email={email} onNavigate={closeMenu} onClose={closeMenu} />
      </dialog>
      <div className={styles.workspace}>
        <Header onOpenMenu={openMenu} menuOpen={menuOpen} />
        <main id="main-content" className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
