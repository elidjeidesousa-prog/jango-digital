import React from "react";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { GraduationCap, Clock, BookOpen, ArrowRight, CheckCircle2 } from "lucide-react";

const availableCourses = [
  {
    id: "course-1",
    slug: "gestao-estrategica-pme-angola",
    title: "Gestão Estratégica e Financeira para PMEs em Angola",
    headline: "Domine o fluxo de caixa, precificação de serviços e planeamento fiscal no mercado nacional.",
    estimatedHours: 18,
    sectionsCount: 5,
    lessonsCount: 24,
    regularPrice: 35000,
    salePrice: 28000,
    instructor: "Consultores Especialistas em Gestão",
  },
  {
    id: "course-2",
    slug: "oratoria-comunicacao-assertiva-negocios",
    title: "Oratória e Comunicação Assertiva no Ambiente Corporativo",
    headline: "Aprenda a conduzir apresentações de alto impacto, liderar equipas e falar com segurança.",
    estimatedHours: 12,
    sectionsCount: 4,
    lessonsCount: 16,
    regularPrice: 28000,
    salePrice: 22000,
    instructor: "Especialista em Comunicação Corporativa",
  },
  {
    id: "course-3",
    slug: "marketing-digital-vendas-mercado-angolano",
    title: "Marketing Digital e Vendas Práticas para Angola",
    headline: "Estratégias comprovadas para atrair clientes através de redes sociais e canais digitais locais.",
    estimatedHours: 20,
    sectionsCount: 6,
    lessonsCount: 30,
    regularPrice: 32000,
    salePrice: null,
    instructor: "Equipa de Marketing Jango Digital",
  },
];

export default function CoursesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl space-y-12">
      {/* Hero de Cursos */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="secondary" className="text-xs uppercase tracking-wider">
          Formações Digitais Estruturadas
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-jango-green">
          Cursos Práticos e Masterclasses
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Desenvolva competências práticas com conteúdos organizados por módulos, recursos complementares e acompanhamento de progresso de aprendizagem.
        </p>
      </div>

      {/* Grade de Cursos Disponíveis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {availableCourses.map((course) => (
          <Card key={course.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow border-border">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="flex items-center gap-1 text-[11px]">
                  <GraduationCap className="w-3.5 h-3.5" /> Curso Estruturado
                </Badge>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-jango-green" /> {course.estimatedHours} horas
                </span>
              </div>

              <h2 className="font-heading font-bold text-lg text-jango-green leading-snug">
                {course.title}
              </h2>

              <p className="text-xs text-gray-600 leading-relaxed">
                {course.headline}
              </p>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>{course.sectionsCount} Módulos</span>
                <span>{course.lessonsCount} Aulas Gravadas</span>
              </div>

              {/* Preço em Kwanzas */}
              <div className="pt-2 flex items-baseline gap-2">
                {course.salePrice ? (
                  <>
                    <span className="text-2xl font-heading font-extrabold text-jango-green">
                      {formatCurrency(course.salePrice)}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      {formatCurrency(course.regularPrice)}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-heading font-extrabold text-jango-green">
                    {formatCurrency(course.regularPrice)}
                  </span>
                )}
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0 flex gap-2">
              <Link href={`/courses/${course.slug}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full text-xs">
                  Ver Programa
                </Button>
              </Link>
              <Link href="/cart" className="flex-1">
                <Button variant="default" size="sm" className="w-full text-xs font-bold">
                  Comprar Curso
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
