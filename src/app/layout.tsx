import type { Metadata } from "next";
import "./globals.css";
import { StoreHeader } from "@/components/layout/store-header";
import { StoreFooter } from "@/components/layout/store-footer";
import { AiAssistantWidget } from "@/components/ui/ai-assistant-widget";

export const metadata: Metadata = {
  title: "Jango Digital | O conhecimento, as oportunidades e as soluções ao seu alcance",
  description:
    "Compre livros digitais, cursos práticos, modelos e ferramentas profissionais em Kwanzas (AOA) com entrega digital segura.",
  keywords: ["Jango Digital", "comércio digital Angola", "livros digitais Luanda", "cursos online Angola", "eBooks Kwanza"],
  openGraph: {
    title: "Jango Digital — Ecossistema de Comércio Digital para Angola",
    description: "O conhecimento, as oportunidades e as soluções ao seu alcance.",
    siteName: "Jango Digital",
    locale: "pt_AO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO">
      <body className="min-h-screen flex flex-col bg-jango-beige text-jango-soft-black font-body">
        <StoreHeader />
        <main className="flex-1">{children}</main>
        <StoreFooter />
        <AiAssistantWidget />
      </body>
    </html>
  );
}
