import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters";
import {
  GraduationCap,
  Clock,
  BookOpen,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  PlayCircle,
} from "lucide-react";

export default function CourseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const course = {
    title: "Gestão Estratégica e Financeira para PMEs em Angola",
    slug: params.slug,
    headline:
      "Aprenda a estruturar o fluxo de caixa, precificar produtos e serviços e planejar o crescimento sustentável no contexto empresarial nacional.",
    description:
      "Este curso prático foi desenvolvido especificamente para empresários, gestores e profissionais que atuam no mercado de Angola. Aborda desde a organização da tesouraria diária até a elaboração de orçamentos e mitigação de riscos cambiais e inflacionários.",
    regularPrice: 35000,
    salePrice: 28000,
    estimatedHours: 18,
    instructor: "Consultores Especialistas em Gestão e Finanças",
    modules: [
      {
        title: "Módulo 1: Fundamentos do Fluxo de Caixa no Mercado Angolano",
        lessons: [
          "1.1 Abertura e Princípios de Gestão de Tesouraria",
          "1.2 Controlo Rigoroso de Entradas e Saídas em Kwanzas",
          "1.3 Gestão de Contas a Receber e Políticas de Crédito",
        ],
      },
      {
        title: "Módulo 2: Custos, Despesas e Margem de Contribuição",
        lessons: [
          "2.1 Cálculo de Custos Fixos e Variáveis em Angola",
          "2.2 Precificação de Produtos Físicos vs. Serviços",
          "2.3 Ponto de Equilíbrio Operacional",
        ],
      },
      {
        title: "Módulo 3: Planeamento Orçamental e Fiscal",
        lessons: [
          "3.1 Orçamento Anual e Revisões Trimestrais",
          "3.2 Obrigações Fiscais e Boas Práticas de Conformidade",
          "3.3 Tomada de Decisão Baseada em Dados e Indicadores",
        ],
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl space-y-10">
      <Link
        href="/courses"
        className="text-xs font-semibold text-jango-green hover:text-jango-gold inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Voltar ao Catálogo de Cursos
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Detalhes do Curso e Programa */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="text-xs uppercase">
              Formação Prática
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-jango-green leading-tight">
              {course.title}
            </h1>
            <p className="text-base text-gray-700 leading-relaxed font-medium">
              {course.headline}
            </p>
            <div className="flex items-center gap-6 text-xs text-gray-500 pt-2 border-t border-gray-100">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-jango-green" /> {course.estimatedHours} horas de formação
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-jango-green" /> 3 Módulos Completos
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-jango-green" /> Acesso Vitalício
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-jango-green">
              Sobre a Formação
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Estrutura Curricular / Programa */}
          <div className="space-y-4">
            <h2 className="text-xl font-heading font-bold text-jango-green">
              Programa Curricular
            </h2>
            <div className="space-y-3">
              {course.modules.map((mod, idx) => (
                <Card key={idx} className="p-4 border-border">
                  <h3 className="font-heading font-bold text-sm text-jango-green mb-2.5">
                    {mod.title}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-gray-600 pl-2">
                    {mod.lessons.map((lesson, lIdx) => (
                      <li key={lIdx} className="flex items-center gap-2">
                        <PlayCircle className="w-3.5 h-3.5 text-jango-gold shrink-0" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Caixa de Compra / Matrícula */}
        <div className="space-y-4 sticky top-24">
          <Card className="p-6 space-y-5 border-2 border-jango-gold/40 shadow-md">
            <div>
              <span className="text-xs text-gray-500 block">Investimento Único:</span>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-3xl font-heading font-extrabold text-jango-green">
                  {formatCurrency(course.salePrice)}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  {formatCurrency(course.regularPrice)}
                </span>
              </div>
              <span className="text-[11px] text-emerald-700 font-semibold block mt-1">
                Economia de {formatCurrency(course.regularPrice - course.salePrice)}
              </span>
            </div>

            <div className="space-y-2">
              <Link href="/cart" className="w-full block">
                <Button variant="secondary" size="lg" className="w-full font-bold text-xs">
                  Comprar Curso Agora
                </Button>
              </Link>
              <Link href="/cart" className="w-full block">
                <Button variant="outline" size="sm" className="w-full text-xs">
                  Adicionar ao Carrinho
                </Button>
              </Link>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2 text-xs text-gray-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Acesso imediato após confirmação
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Pagamento por Transferência ou Express
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Materiais e planilhas para download
              </span>
            </div>
          </Card>

          <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-700" />
            <span>Garantia de conformidade comercial Jango Digital.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
