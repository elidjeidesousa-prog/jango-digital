"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  PlayCircle,
  CheckCircle,
  Circle,
  ArrowLeft,
  FileText,
  ChevronRight,
  BookOpen,
} from "lucide-react";

export default function CourseLearningPlayerPage({
  params,
}: {
  params: { courseId: string };
}) {
  // Dados demonstrativos estruturados do curso
  const courseData = {
    title: "Gestão Estratégica e Financeira para PMEs em Angola",
    sections: [
      {
        id: "sec-1",
        title: "Módulo 1: Fundamentos do Fluxo de Caixa no Mercado Angolano",
        lessons: [
          {
            id: "les-1",
            title: "1.1 Abertura e Princípios de Gestão de Tesouraria",
            duration: "18 min",
            completed: true,
            content:
              "Nesta aula abordamos a diferença essencial entre lucro contábil e liquidez financeira real, ajustando as boas práticas ao cenário bancário e cambial de Angola.",
          },
          {
            id: "les-2",
            title: "1.2 Controlo Rigoroso de Entradas e Saídas em Kwanzas",
            duration: "24 min",
            completed: false,
            content:
              "Como parametrizar o mapa diário de tesouraria, gerir prazos médios de pagamento a fornecedores e antecipar períodos sazonais de baixa faturação.",
          },
        ],
      },
      {
        id: "sec-2",
        title: "Módulo 2: Precificação e Margem de Contribuição",
        lessons: [
          {
            id: "les-3",
            title: "2.1 Cálculo de Custos Fixos e Variáveis em Angola",
            duration: "30 min",
            completed: false,
            content:
              "Estruturação de tabelas de custos operacionais diretos e determinação da margem mínima de segurança para produtos e serviços.",
          },
        ],
      },
    ],
  };

  const [activeLessonId, setActiveLessonId] = useState("les-1");
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({
    "les-1": true,
  });

  // Identificar a aula ativa
  const activeLesson =
    courseData.sections
      .flatMap((s) => s.lessons)
      .find((l) => l.id === activeLessonId) || courseData.sections[0].lessons[0];

  const toggleLessonCompletion = (lessonId: string) => {
    setCompletedLessons((prev) => ({
      ...prev,
      [lessonId]: !prev[lessonId],
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Topo do Player */}
      <header className="bg-jango-soft-black text-white h-14 px-4 flex items-center justify-between border-b border-jango-gold/20 shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/customer/courses"
            className="text-xs text-gray-300 hover:text-jango-gold flex items-center gap-1.5 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar aos Cursos
          </Link>
          <span className="text-gray-500 hidden sm:inline">|</span>
          <span className="text-xs font-heading font-bold text-jango-beige truncate max-w-xs sm:max-w-md">
            {courseData.title}
          </span>
        </div>

        <Badge variant="secondary" className="text-[10px] font-bold">
          Ambiente de Aprendizagem
        </Badge>
      </header>

      {/* Conteúdo: Player + Índice Lateral */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Área Central: Aula Ativa e Recursos */}
        <main className="flex-1 p-4 sm:p-8 space-y-6 overflow-y-auto">
          {/* Ecrã de Vídeo / Áudio / Conteúdo Didático */}
          <div className="aspect-video w-full max-w-4xl mx-auto rounded-lg bg-jango-green/90 border border-border shadow-md flex flex-col items-center justify-center text-white p-6 text-center">
            <PlayCircle className="w-16 h-16 text-jango-gold mb-3" />
            <h2 className="text-lg font-heading font-bold text-white max-w-md">
              {activeLesson.title}
            </h2>
            <p className="text-xs text-jango-beige/80 mt-1">Duração estimada: {activeLesson.duration}</p>
          </div>

          {/* Descrição da Aula e Ação de Conclusão */}
          <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg border border-border shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Aula Selecionada
                </span>
                <h1 className="text-xl font-heading font-bold text-jango-green mt-0.5">
                  {activeLesson.title}
                </h1>
              </div>

              <Button
                variant={completedLessons[activeLesson.id] ? "default" : "secondary"}
                size="sm"
                onClick={() => toggleLessonCompletion(activeLesson.id)}
                className="text-xs font-bold flex items-center gap-2 shrink-0"
              >
                {completedLessons[activeLesson.id] ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Aula Concluída
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" /> Marcar como Concluída
                  </>
                )}
              </Button>
            </div>

            <div className="text-xs text-gray-700 leading-relaxed space-y-3">
              <h3 className="font-heading font-bold text-sm text-jango-soft-black">
                Orientações Didáticas e Resumo
              </h3>
              <p>{activeLesson.content}</p>
            </div>
          </div>
        </main>

        {/* Barra Lateral: Índice de Módulos e Aulas */}
        <aside className="w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-gray-200 p-4 shrink-0 overflow-y-auto">
          <div className="mb-4 pb-3 border-b border-gray-100">
            <h3 className="font-heading font-bold text-sm text-jango-green flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-jango-gold" /> Estrutura do Curso
            </h3>
            <span className="text-[11px] text-gray-400">Clique para navegar pelas aulas</span>
          </div>

          <div className="space-y-4">
            {courseData.sections.map((section) => (
              <div key={section.id} className="space-y-2">
                <h4 className="text-xs font-heading font-bold text-gray-700 bg-jango-beige/60 p-2 rounded">
                  {section.title}
                </h4>

                <div className="space-y-1 pl-1">
                  {section.lessons.map((lesson) => {
                    const isSelected = lesson.id === activeLessonId;
                    const isDone = completedLessons[lesson.id];
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`w-full text-left p-2 rounded-md text-xs transition-colors flex items-center justify-between gap-2 ${
                          isSelected
                            ? "bg-jango-green text-white font-semibold"
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {isDone ? (
                            <CheckCircle className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-jango-gold" : "text-emerald-600"}`} />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          )}
                          <span className="truncate">{lesson.title}</span>
                        </div>
                        <span className={`text-[10px] shrink-0 ${isSelected ? "text-jango-beige" : "text-gray-400"}`}>
                          {lesson.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
