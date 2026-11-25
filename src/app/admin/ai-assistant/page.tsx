"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Sparkles, Send, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";

export default function AdminAiAssistantPage() {
  const [task, setTask] = useState<"DESCRIPTION" | "SUPPORT_SUMMARY" | "CAMPAIGN">("DESCRIPTION");
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setTimeout(() => {
      if (task === "DESCRIPTION") {
        setOutput(
          `[Sugestão de Descrição Comercial para o Mercado Angolano]\n\nTítulo Otimizado: ${prompt}\n\nResumo: Desenvolvido especificamente para atender às exigências de profissionais e empresas em Angola, este material oferece orientações práticas para tomada de decisão e redução de custos operacionais.\n\nBenefícios Chave:\n• Adequado à legislação e contexto financeiro em Kwanzas (AOA).\n• Exemplos reais de aplicação em empresas locais.\n• Formato digital leve para fácil leitura e consulta móvel.`
        );
      } else if (task === "SUPPORT_SUMMARY") {
        setOutput(
          `[Resumo Executivo do Atendimento]:\n• Cliente confirmou envio de comprovativo via BFA no valor exato da encomenda.\n• Ação Recomendada: Conferir extrato bancário oficial e proceder com a aprovação na Fila de Reconciliação.`
        );
      } else {
        setOutput(
          `[Proposta de Campanha Promocional]:\n• Nome da Campanha: Oportunidade Digital Luanda\n• Cupão Sugerido: JANGO15 (15% de desconto em formações executivas)\n• Canal Recomendado: Notificação interna e destaque na página inicial.`
        );
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-heading font-bold text-jango-green flex items-center gap-2">
          <Bot className="w-6 h-6 text-jango-gold" /> Copiloto Administrativo IA
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Assistente para redação de descrições comerciais, síntese de tickets de suporte e ideias de campanhas.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => setTask("DESCRIPTION")}
          className={`p-3.5 rounded-lg border text-left text-xs transition-all ${
            task === "DESCRIPTION"
              ? "bg-jango-green text-white border-jango-green shadow-sm"
              : "bg-white text-gray-700 border-gray-200 hover:border-jango-gold"
          }`}
        >
          <strong className="block font-bold mb-0.5">Descrição de Produto</strong>
          <span className="text-[11px] opacity-80">Criar textos comerciais e SEO</span>
        </button>

        <button
          onClick={() => setTask("SUPPORT_SUMMARY")}
          className={`p-3.5 rounded-lg border text-left text-xs transition-all ${
            task === "SUPPORT_SUMMARY"
              ? "bg-jango-green text-white border-jango-green shadow-sm"
              : "bg-white text-gray-700 border-gray-200 hover:border-jango-gold"
          }`}
        >
          <strong className="block font-bold mb-0.5">Resumo de Suporte</strong>
          <span className="text-[11px] opacity-80">Sintetizar histórico de cliente</span>
        </button>

        <button
          onClick={() => setTask("CAMPAIGN")}
          className={`p-3.5 rounded-lg border text-left text-xs transition-all ${
            task === "CAMPAIGN"
              ? "bg-jango-green text-white border-jango-green shadow-sm"
              : "bg-white text-gray-700 border-gray-200 hover:border-jango-gold"
          }`}
        >
          <strong className="block font-bold mb-0.5">Campanhas Promocionais</strong>
          <span className="text-[11px] opacity-80">Ideias de cupões e slogans</span>
        </button>
      </div>

      <Card>
        <CardHeader className="border-b border-gray-100 py-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-jango-gold" /> Solicitação ao Copiloto
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 space-y-4">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700">
                {task === "DESCRIPTION"
                  ? "Indique o título do produto ou tópico principal:"
                  : task === "SUPPORT_SUMMARY"
                  ? "Cole as mensagens do ticket ou relato do cliente:"
                  : "Indique o objetivo da campanha ou categoria:"}
              </label>
              <textarea
                rows={3}
                required
                placeholder="Ex: Guia prático de cálculo de impostos para freelancers em Luanda..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-jango-green"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              size="sm"
              variant="default"
              className="text-xs font-bold flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {loading ? "A processar..." : "Gerar com IA"}
            </Button>
          </form>

          {output && (
            <div className="pt-4 border-t border-gray-100 space-y-2 animate-in fade-in">
              <span className="text-xs font-bold text-jango-green flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Resultado Gerado:
              </span>
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-800 whitespace-pre-line leading-relaxed font-mono">
                {output}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
