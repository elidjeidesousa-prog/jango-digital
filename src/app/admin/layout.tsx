"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  CreditCard,
  DownloadCloud,
  RotateCcw,
  Users,
  ShieldAlert,
  Settings,
  ArrowLeft,
} from "lucide-react";

const adminNav = [
  { name: "Painel Geral", href: "/admin", icon: LayoutDashboard },
  { name: "Catálogo & Ficheiros", href: "/admin/products", icon: Package },
  { name: "Encomendas", href: "/admin/orders", icon: ShoppingBag },
  { name: "Verificar Pagamentos", href: "/admin/payments", icon: CreditCard },
  { name: "Entregas Digitais", href: "/admin/deliveries", icon: DownloadCloud },
  { name: "Reembolsos", href: "/admin/refunds", icon: RotateCcw },
  { name: "Utilizadores & RBAC", href: "/admin/users", icon: Users },
  { name: "Auditoria (Audit Logs)", href: "/admin/audit", icon: ShieldAlert },
  { name: "Configurações da Loja", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-body">
      {/* Barra Superior Administrativa */}
      <header className="bg-jango-soft-black text-white h-16 border-b-2 border-jango-gold flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <Logo variant="horizontal" theme="dark" />
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-jango-green text-jango-gold border border-jango-gold/30">
            Control Center
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xs text-jango-beige hover:text-jango-gold flex items-center gap-1.5 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Ver Loja Pública
          </Link>
        </div>
      </header>

      {/* Conteúdo com Barra Lateral */}
      <div className="flex-1 flex flex-col md:flex-row">
        <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-4 shrink-0">
          <div className="px-3 py-2 mb-4">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Gestão da Plataforma
            </span>
          </div>

          <nav className="space-y-1">
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold transition-colors",
                    isActive
                      ? "bg-jango-green text-white"
                      : "text-gray-700 hover:bg-jango-beige/60 hover:text-jango-green"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
