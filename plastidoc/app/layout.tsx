import type { Metadata, Viewport } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/app/components/ui/sonner";
import { DescriptionProvider } from "./providers/DescriptionProvider";

export const metadata: Metadata = {
  title: "PlastiDoc",
  description: "Sistema de descrições cirúrgicas",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={cn("font-sans")}>
      <body>
        <DescriptionProvider>{children}</DescriptionProvider>
        <Toaster richColors position="top-right" expand={false} closeButton />
      </body>
    </html>
  );
}
