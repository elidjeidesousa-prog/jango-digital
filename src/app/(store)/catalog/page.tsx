"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES } from "@/lib/catalog-data";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  BookOpen,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Filter,
  FileText,
} from "lucide-react";

function CatalogInner() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        !selectedCategory || product.categorySlug === selectedCategory;
      const matchesSearch =
        !searchTerm ||
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl">
      {/* Cabeçalho do Catálogo */}
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-jango-green">
          Catálogo de Produtos Digitais
        </h1>
        <p className="text-sm text-gray-600 mt-2 max-w-2xl">
          Explore livros digitais, cursos completos, planilhas e ferramentas profissionais concebidas para impulsionar a sua carreira e negócios em Angola.
        </p>
      </div>

      {/* Barra de Filtros e Pesquisa */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Pesquisa por Texto */}
        <div className="relative w-full md:max-w-md">
          <Input
            type="text"
            placeholder="Pesquisar por título, autor ou palavra-chave..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-11"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
        </div>

        {/* Categorias - Seleção Rápida */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === null
                ? "bg-jango-green text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Todos ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-jango-green text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Produtos */}
      {filteredProducts.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-jango-beige flex items-center justify-center mx-auto text-jango-green">
              <Search className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-heading font-bold text-jango-green">
              Nenhum produto encontrado
            </h2>
            <p className="text-xs text-gray-600">
              Não encontramos nenhum produto que corresponda aos filtros selecionados. Tente pesquisar com outros termos ou limpar os filtros.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory(null);
              }}
              className="mt-2 text-xs"
            >
              Limpar Filtros
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="flex flex-col justify-between hover:shadow-lg transition-shadow border-gray-200"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="bg-jango-beige/60 text-jango-green border-jango-green/30 text-xs">
                    {product.category}
                  </Badge>
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    {product.type === "COURSE" ? (
                      <GraduationCap className="w-3.5 h-3.5 text-jango-green" />
                    ) : (
                      <FileText className="w-3.5 h-3.5 text-jango-green" />
                    )}
                    {product.format}
                  </span>
                </div>

                <div className="space-y-2">
                  <Link href={`/catalog/${product.slug}`} className="group">
                    <h3 className="font-heading font-bold text-lg text-jango-soft-black group-hover:text-jango-green transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>{product.specs}</span>
                  <span className="font-medium text-emerald-700 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Acesso Imediato
                  </span>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0 flex flex-col gap-3">
                <div className="w-full flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-gray-500">Preço em Kwanzas:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-heading font-extrabold text-jango-green">
                        {formatCurrency(product.salePrice ?? product.regularPrice)}
                      </span>
                      {product.salePrice && (
                        <span className="text-xs line-through text-gray-400">
                          {formatCurrency(product.regularPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="w-full grid grid-cols-2 gap-2">
                  <Link href={`/catalog/${product.slug}`} className="w-full">
                    <Button variant="outline" size="sm" className="w-full text-xs font-semibold">
                      Ver Detalhes
                    </Button>
                  </Link>
                  <Link href={`/checkout?productId=${product.id}`} className="w-full">
                    <Button variant="secondary" size="sm" className="w-full text-xs font-bold flex items-center justify-center gap-1">
                      Comprar <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-16 text-center text-sm text-gray-500">A carregar o catálogo de produtos...</div>}>
      <CatalogInner />
    </Suspense>
  );
}
