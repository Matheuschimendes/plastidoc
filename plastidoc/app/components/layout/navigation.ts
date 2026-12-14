import {
  ClipboardList,
  FilePlus2,
  History,
  LayoutDashboard,
  ListChecks,
  Settings2,
  Stethoscope,
  Users,
} from "lucide-react";

export const mainNavigation = [
  { title: "Visão geral", href: "/dashboard", icon: LayoutDashboard },
  { title: "Nova descrição", href: "/descriptions/new", icon: FilePlus2 },
  { title: "Minhas descrições", href: "/descriptions", icon: History },
];

export const adminNavigation = [
  { title: "Cirurgias", href: "/admin/surgeries", icon: Stethoscope },
  { title: "Perguntas", href: "/admin/questions", icon: ClipboardList },
  { title: "Opções", href: "/admin/options", icon: ListChecks },
  { title: "Médicos", href: "/admin/users", icon: Users },
  { title: "Configurações", href: "/admin/settings", icon: Settings2 },
];

export function isNavigationActive(pathname: string, href: string) {
  if (href === "/descriptions" && pathname === "/descriptions/new") return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
