import { DashboardOverview } from "@/app/components/dashboard/DashboardOverview";

export default function DashboardPage() {
  const dayLabel = new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Fortaleza",
  }).format(new Date());

  return <DashboardOverview dayLabel={dayLabel} />;
}
