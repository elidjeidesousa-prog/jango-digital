"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  GraduationCap,
  ShoppingBag,
  LifeBuoy,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { signOut } from "next-auth/react";

const navigationItems = [
  { name: "Visão Geral", href: "/customer", icon: LayoutDashboard },
  { name: "Biblioteca Digital", href: "/customer/library", icon: BookOpen },
  { name: "Meus Cursos", href: "/customer/courses", icon: GraduationCap },
  { name: "Minhas Encomendas", href: "/customer/orders", icon: ShoppingBag },
  { name: "Suporte e Ajuda", href: "/customer/support", icon: LifeBuoy },
  { name: "Dados do Perfil", href: "/customer/profile", icon: User },
];

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Barra Lateral do Cliente */}
        <aside className="w-full md:w-64 bg-white rounded-lg border border-border shadow-sm p-4 shrink-0">
          <div className="mb-6 px-3 py-2 border-b border-gray-100">
            <h2 className="font-heading font-bold text-base text-jango-green">
              Área do Cliente
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Gerir compras e acessos</p>
          </div>

          <nav className="space-y-1">
            {navigationItems.map((item) => {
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

            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors mt-6 pt-4 border-t border-gray-100"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Terminar Sessão</span>
            </button>
          </nav>
        </aside>

        {/* Conteúdo Principal da Área do Cliente */}
        <div className="flex-1 w-full">{children}</div>
      </div>
    </div>
  );
}
