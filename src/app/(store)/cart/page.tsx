"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";

export default function CartPage() {
  // Estado local demonstrativo do carrinho multiproduto
  const [items, setItems] = useState<
    Array<{
      id: string;
      title: string;
      format: string;
      unitPrice: number;
      quantity: number;
    }>
  >([]);

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const total = subtotal;

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-8">
        <Link
          href="/catalog"
          className="text-xs font-semibold text-jango-green hover:text-jango-gold inline-flex items-center gap-1.5 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Continuar a Explorar o Catálogo
        </Link>
        <h1 className="text-3xl font-heading font-extrabold text-jango-green">
          Carrinho de Compras
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          Revise os produtos digitais selecionados antes de avançar para a finalização da encomenda.
        </p>
      </div>

      {items.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-jango-beige flex items-center justify-center mx-auto text-jango-green">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-heading font-bold text-jango-green">
              O seu carrinho está vazio
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              Explore o catálogo de livros digitais, ferramentas e cursos do Jango Digital para adicionar múltiplos produtos ao seu pedido.
            </p>
            <div className="pt-2">
              <Link href="/catalog">
                <Button variant="secondary" className="font-bold text-xs flex items-center gap-2 mx-auto">
                  Explorar Catálogo <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Lista de Itens do Carrinho */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader className="border-b border-gray-100 py-4">
                <CardTitle className="text-base">Itens Selecionados ({items.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-gray-100">
                {items.map((item) => (
                  <div key={item.id} className="p-4 sm:p-6 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-[10px] mb-1">
                        {item.format}
                      </Badge>
                      <h3 className="font-heading font-bold text-sm text-jango-green">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {formatCurrency(item.unitPrice)} cada
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-heading font-bold text-sm text-jango-green">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-600 p-1 rounded transition-colors"
                        title="Remover item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Resumo da Encomenda */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="border-b border-gray-100 py-4">
                <CardTitle className="text-base">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-jango-soft-black">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Descontos:</span>
                  <span className="font-semibold text-emerald-600">0,00 Kz</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between text-sm font-bold text-jango-green">
                  <span>Total a Pagar:</span>
                  <span className="text-lg font-heading font-extrabold text-jango-green">
                    {formatCurrency(total)}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="p-5 pt-0">
                <Link href="/checkout" className="w-full">
                  <Button variant="secondary" size="lg" className="w-full font-bold text-xs flex items-center justify-center gap-2">
                    Avançar para o Checkout <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-700" />
              <span>Cálculo seguro no servidor com garantia de preço oficial.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
