import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS } from "@/lib/catalog-data";
import { formatCurrency } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProductGallery } from "@/components/store/product-gallery";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  DownloadCloud,
  CheckCircle2,
  FileText,
  Clock,
  UserCheck,
  CreditCard,
  Building2,
  Lock,
} from "lucide-react";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const effectivePrice = product.salePrice ?? product.regularPrice;

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      {/* Navegação Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-jango-green">Início</Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-jango-green">Catálogo</Link>
        <span>/</span>
        <span className="text-jango-soft-black font-semibold truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Conteúdo Principal do Produto */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Coluna Esquerda: Galeria Visual, Detalhes e Descrição */}
        <div className="lg:col-span-2 space-y-8">
          {/* GALERIA DE CAPA E CRIATIVOS DE APOIO */}
          <ProductGallery
            coverImage={product.coverImage}
            creativeGallery={product.creativeGallery}
            title={product.title}
          />

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="bg-jango-beige/60 text-jango-green border-jango-green/30 text-xs">
                {product.category}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {product.format}
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-jango-green leading-snug">
              {product.title}
            </h1>
            <p className="text-xs text-gray-500 flex items-center gap-2">
              <UserCheck className="w-3.5 h-3.5 text-jango-gold" />
              <span>Autoria: <strong>{product.author}</strong></span>
            </p>
          </div>

          {/* Descrição Completa */}
          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-heading font-bold text-jango-green mb-3">
              Sobre este Produto
            </h2>
            <p className="text-sm leading-relaxed mb-4">
              {product.fullDesc}
            </p>

            <h3 className="text-sm font-heading font-bold text-jango-soft-black mb-3">
              O que está incluído no pacote:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 not-prose">
              {product.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Especificações Técnicas */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
            <h2 className="text-lg font-heading font-bold text-jango-green">
              Especificações Técnicas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500 block mb-1">Formato de Entrega:</span>
                <strong className="text-gray-800">{product.format}</strong>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500 block mb-1">Extensão / Duração:</span>
                <strong className="text-gray-800">{product.specs}</strong>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-500 block mb-1">Tamanho do Arquivo:</span>
                <strong className="text-gray-800">{product.fileSize}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Caixa de Compra e Garantias */}
        <div className="space-y-6">
          <Card className="sticky top-24 border-2 border-jango-gold/40 shadow-lg">
            <CardContent className="p-6 space-y-6">
              <div>
                <span className="text-xs text-gray-500">Preço em Kwanzas:</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl font-heading font-extrabold text-jango-green">
                    {formatCurrency(effectivePrice)}
                  </span>
                  {product.salePrice && (
                    <span className="text-sm line-through text-gray-400">
                      {formatCurrency(product.regularPrice)}
                    </span>
                  )}
                </div>
                {product.salePrice && (
                  <span className="inline-block mt-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Poupe {formatCurrency(product.regularPrice - product.salePrice)}
                  </span>
                )}
              </div>

              {/* Ações de Compra */}
              <div className="space-y-3">
                <Link href={`/checkout?productId=${product.id}`} className="w-full block">
                  <Button variant="secondary" className="w-full py-6 font-bold text-sm flex items-center justify-center gap-2 shadow-sm">
                    Comprar Agora <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/cart" className="w-full block">
                  <Button variant="outline" className="w-full py-5 text-xs font-semibold">
                    Adicionar ao Carrinho
                  </Button>
                </Link>
                <p className="text-[11px] text-gray-400 text-center flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" /> Requer login obrigatório para finalizar compra
                </p>
              </div>

              {/* Informações de Confiança */}
              <div className="pt-4 border-t border-gray-100 space-y-3 text-xs text-gray-600">
                <div className="flex items-center gap-2.5">
                  <DownloadCloud className="w-4 h-4 text-jango-green shrink-0" />
                  <span>Download imediato ou acesso aos cursos</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 text-jango-green shrink-0" />
                  <span>Pagamento via Multicaixa Express (MCX)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-jango-green shrink-0" />
                  <span>Transferência bancária (BFA, BAI, BIC)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Garantia de conformidade Jango Digital</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
