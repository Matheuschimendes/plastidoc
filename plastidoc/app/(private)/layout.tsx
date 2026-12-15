// app/(private)/layout.tsx

import { DescriptionProvider } from "@/app/providers/DescriptionProvider";
import { AppShell } from "@/app/components/layout/AppShell";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <DescriptionProvider>
      <AppShell email={session.email}>{children}</AppShell>
    </DescriptionProvider>
  );
}
