"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Search, User, Menu, X } from "lucide-react";

export function StoreHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartItemCount = 0; // Integrado com o módulo de carrinho

  return (
    <header className="sticky top-0 z-50 w-full bg-jango-green text-white shadow-md border-b border-jango-gold/20">
      <div className="container mx-auto px-4 h-18 py-3 flex items-center justify-between gap-4">
        {/* Logo Jango Digital */}
        <Logo variant="horizontal" theme="dark" />

        {/* Barra de Pesquisa Global */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Pesquisar livros, cursos, modelos e ferramentas..."
              className="w-full h-10 pl-10 pr-4 rounded-full text-sm text-jango-soft-black bg-white focus:outline-none focus:ring-2 focus:ring-jango-gold"
            />
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-500" />
          </div>
        </div>

        {/* Ações do Utilizador e Carrinho */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Indicador de Moeda */}
          <span className="hidden lg:inline-flex text-xs font-semibold px-2 py-1 rounded bg-black/20 text-jango-gold border border-jango-gold/30">
            AOA (Kz)
          </span>

          {/* Botão Carrinho de Compras */}
          <Link href="/cart">
            <Button
              variant="secondary"
              size="sm"
              className="relative flex items-center gap-2 rounded-full px-4 text-xs font-bold"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Carrinho</span>
              {cartItemCount > 0 && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-jango-green text-white text-[11px] font-bold">
                  {cartItemCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Minha Conta / Login */}
          <Link href="/login">
            <Button
              variant="outline"
              size="sm"
              className="border-white/40 text-white hover:bg-white/10 flex items-center gap-1.5 rounded-full px-3 text-xs"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Minha Conta</span>
            </Button>
          </Link>

          {/* Botão Menu Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-jango-gold"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-jango-green border-t border-jango-gold/20 px-4 py-4 space-y-3">
          <div className="relative w-full mb-3">
            <input
              type="text"
              placeholder="Pesquisar catálogo..."
              className="w-full h-10 pl-10 pr-4 rounded-md text-sm text-jango-soft-black bg-white"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
          </div>
          <nav className="flex flex-col space-y-2 text-sm font-medium">
            <Link href="/" className="py-2 hover:text-jango-gold">Início</Link>
            <Link href="/catalog" className="py-2 hover:text-jango-gold">Todos os Produtos</Link>
            <Link href="/courses" className="py-2 hover:text-jango-gold">Cursos e Formações</Link>
            <Link href="/customer/library" className="py-2 hover:text-jango-gold">Minha Biblioteca</Link>
            <Link href="/admin" className="py-2 text-jango-gold hover:underline">Painel de Controlo</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
