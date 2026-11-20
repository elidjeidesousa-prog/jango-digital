import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  FileSpreadsheet,
  Globe2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

// Categorias em destaque para navegação rápida
const featuredCategories = [
  {
    title: "Livros e eBooks",
    slug: "livros-e-ebooks",
    icon: BookOpen,
    desc: "Obras em PDF e EPUB para leitura no computador, tablet ou smartphone.",
  },
  {
    title: "Cursos e Masterclasses",
    slug: "cursos-e-masterclasses",
    icon: GraduationCap,
    desc: "Aulas estruturadas com recursos didáticos e acompanhamento de progresso.",
  },
  {
    title: "Negócios e Empreendedorismo",
    slug: "negocios-e-empreendedorismo",
    icon: Briefcase,
    desc: "Guias práticos e metodologias para o mercado angolano.",
  },
  {
    title: "Modelos e Ferramentas",
    slug: "templates-e-ferramentas",
    icon: FileSpreadsheet,
    desc: "Planilhas, minutas e templates prontos para aplicação profissional.",
  },
  {
    title: "Idiomas",
    slug: "idiomas",
    icon: Globe2,
    desc: "Materiais focados no desenvolvimento linguístico prático.",
  },
  {
    title: "Produtividade",
    slug: "produtividade",
    icon: Sparkles,
    desc: "Métodos e guias para organização da rotina e foco diário.",
  },
];

// Amostra de produtos para visualização inicial no catálogo (dados demonstrativos auditados)
const sampleCatalogProducts = [
  {
    id: "prod-1",
    slug: "guia-gestao-financeira-pme-angola",
    title: "Guia de Gestão Financeira para Pequenas Empresas em Angola",
    type: "DIGITAL_FILE",
    format: "PDF",
    category: "Negócios e Empreendedorismo",
    regularPrice: 14500,
    salePrice: 11500,
    shortDesc: "Manual prático de controlo de caixa, margens e custos operacionais ajustado ao contexto financeiro nacional.",
  },
  {
    id: "prod-2",
    slug: "curso-oratoria-comunicacao-profissional",
    title: "Curso Prático de Oratória e Comunicação Assertiva",
    type: "COURSE",
    format: "Vídeo + Aulas",
    category: "Cursos e Masterclasses",
    regularPrice: 28000,
    salePrice: 22000,
    shortDesc: "Aprenda a estruturar discursos, conduzir reuniões corporativas e falar com clareza e autoridade.",
  },
  {
    id: "prod-3",
    slug: "pacote-planilhas-orcamento-fluxo-caixa",
    title: "Pacote Profissional de Planilhas: Fluxo de Caixa e Orçamento",
    type: "DIGITAL_FILE",
    format: "ZIP / Excel",
    category: "Modelos e Ferramentas",
    regularPrice: 9500,
    salePrice: null,
    shortDesc: "Templates automatizados em Excel prontos para utilização com gráficos e relatórios gerenciais.",
  },
];

export default function StorefrontHomePage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* 1. Secção Hero: Posicionamento Oficial Jango Digital */}
      <section className="relative bg-jango-green text-white py-16 md:py-24 border-b border-jango-gold/30">
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-6">
          <Badge variant="secondary" className="px-4 py-1.5 text-xs tracking-wider uppercase">
            Ecossistema de Comércio Digital
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight leading-tight text-white">
            O conhecimento, as oportunidades e as soluções{" "}
            <span className="text-jango-gold underline decoration-jango-gold/60 underline-offset-8">
              ao seu alcance.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-jango-beige/90 max-w-2xl mx-auto leading-relaxed">
            Descubra livros digitais, cursos práticos, modelos e ferramentas profissionais. Compre em Kwanzas (AOA) com total transparência e acesso protegido aos seus ficheiros.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/catalog">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto font-bold flex items-center gap-2">
                Explorar Catálogo Completo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/how-to-buy">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                Como Funciona a Compra
              </Button>
            </Link>
          </div>

          {/* Destaques de Confiança e Operação Local */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-jango-beige/80">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-jango-gold" /> Moeda nacional (Kz / AOA)
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-jango-gold" /> Pagamento por Transferência ou Express
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-jango-gold" /> Ficheiros digitais e cursos verificados
            </span>
          </div>
        </div>
      </section>

      {/* 2. Navegação por Categorias */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-heading font-bold text-jango-green">
              Explorar por Categoria
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Encontre o formato e o tema ideal para os seus objetivos de estudo ou trabalho.
            </p>
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-jango-green hover:text-jango-gold flex items-center gap-1">
            Ver todas as categorias <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredCategories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/catalog?category=${cat.slug}`}
                className="group p-5 rounded-lg border border-border bg-white hover:border-jango-gold/60 transition-all hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-md bg-jango-beige group-hover:bg-jango-green group-hover:text-white transition-colors text-jango-green">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-base text-jango-green group-hover:text-jango-gold transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Produtos em Destaque no Catálogo */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <Badge variant="outline" className="mb-2">Seleção em Destaque</Badge>
            <h2 className="text-2xl font-heading font-bold text-jango-green">
              Produtos Digitais e Cursos Recentes
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Adicione múltiplos produtos ao carrinho e conclua a sua encomenda num único pedido.
            </p>
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-jango-green hover:text-jango-gold flex items-center gap-1">
            Ver Catálogo Completo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleCatalogProducts.map((product) => (
            <Card key={product.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow border-border">
              <CardContent className="p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={product.type === "COURSE" ? "secondary" : "default"}>
                    {product.type === "COURSE" ? "Curso Digital" : `Ficheiro ${product.format}`}
                  </Badge>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-jango-green leading-snug line-clamp-2">
                  {product.title}
                </h3>

                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {product.shortDesc}
                </p>

                {/* Preços Calculados em Kwanzas */}
                <div className="pt-2 flex items-baseline gap-2">
                  {product.salePrice ? (
                    <>
                      <span className="text-xl font-heading font-extrabold text-jango-green">
                        {formatCurrency(product.salePrice)}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        {formatCurrency(product.regularPrice)}
                      </span>
                    </>
                  ) : (
                    <span className="text-xl font-heading font-extrabold text-jango-green">
                      {formatCurrency(product.regularPrice)}
                    </span>
                  )}
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0 flex gap-2">
                <Link href={`/catalog/${product.slug}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Ver Detalhes
                  </Button>
                </Link>
                <Button variant="default" size="sm" className="flex-1 text-xs">
                  Adicionar ao Carrinho
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. Transparência no Processo de Compra e Entrega */}
      <section className="container mx-auto px-4">
        <div className="rounded-xl bg-jango-green text-white p-8 md:p-12 shadow-sm border border-jango-gold/30">
          <div className="max-w-3xl space-y-4">
            <Badge variant="secondary" className="text-xs">Processo Seguro e Transparente</Badge>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold">
              Como funciona o processo de compra no Jango Digital?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-xs">
              <div className="space-y-1.5">
                <span className="text-lg font-bold text-jango-gold">01. Escolha</span>
                <p className="text-jango-beige/90">Navegue livremente, selecione os produtos e prepare o seu carrinho multiproduto.</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-lg font-bold text-jango-gold">02. Pagamento</span>
                <p className="text-jango-beige/90">Efetue a transferência ou Express e envie o comprovativo diretamente na sua encomenda.</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-lg font-bold text-jango-gold">03. Entrega</span>
                <p className="text-jango-beige/90">Após verificação administrativa legítima, o acesso é liberado de imediato na sua Biblioteca Digital.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
