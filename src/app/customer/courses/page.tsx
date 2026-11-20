import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, PlayCircle, CheckCircle2, ArrowRight } from "lucide-react";

export default function CustomerCoursesPage() {
  const enrolledCourses: Array<{
    id: string;
    title: string;
    instructor: string;
    progressPercent: number;
    completedLessons: number;
    totalLessons: number;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Meus Cursos e Formações
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Acompanhe as suas aulas, descarregue materiais de estudo e retome de onde parou.
          </p>
        </div>

        <Link href="/courses">
          <Button variant="outline" size="sm" className="text-xs">
            Ver Catálogo de Cursos
          </Button>
        </Link>
      </div>

      {enrolledCourses.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-jango-beige flex items-center justify-center mx-auto text-jango-green">
              <GraduationCap className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-heading font-bold text-jango-green">
              Ainda não está matriculado em nenhum curso
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              Descubra os cursos práticos do Jango Digital com aulas estruturadas e recursos didáticos para o mercado de Angola.
            </p>
            <div className="pt-2">
              <Link href="/courses">
                <Button variant="secondary" className="font-bold text-xs flex items-center gap-2 mx-auto">
                  Explorar Cursos Disponíveis <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrolledCourses.map((course) => (
            <Card key={course.id} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <Badge variant="secondary" className="text-[10px]">
                  Matrícula Ativa
                </Badge>
                <h3 className="font-heading font-bold text-base text-jango-green leading-snug">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-500">Formador: {course.instructor}</p>

                {/* Barra de Progresso */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Progresso da Formação</span>
                    <span className="font-bold text-jango-green">{course.progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-jango-green rounded-full transition-all"
                      style={{ width: `${course.progressPercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-gray-400 block">
                    {course.completedLessons} de {course.totalLessons} aulas concluídas
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <Link href={`/customer/courses/${course.id}/learn`}>
                  <Button size="sm" variant="default" className="w-full text-xs font-bold flex items-center justify-center gap-2">
                    <PlayCircle className="w-4 h-4" /> Continuar Aulas
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
