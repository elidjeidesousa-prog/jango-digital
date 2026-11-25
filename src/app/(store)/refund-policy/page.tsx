import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
      <Link
        href="/"
        className="text-xs font-semibold text-jango-green hover:text-jango-gold inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Voltar à Página Inicial
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-heading font-extrabold text-jango-green">
          Política Oficial de Reembolsos e Devoluções
        </h1>
        <p className="text-xs text-gray-500">Jango Digital • Luanda, Angola</p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              1. Natureza dos Produtos Digitais
            </h2>
            <p>
              Por se tratarem de conteúdos e bens digitais consumíveis e intangíveis, a aquisição de livros digitais, materiais descarregáveis e acessos a cursos é considerada consumada com a liberação na Biblioteca Digital do cliente.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              2. Procedimento de Reembolso em Três Etapas
            </h2>
            <p>
              Para assegurar transparência absoluta e proteção contra fraudes, o Jango Digital adota um fluxo formal e auditado em três etapas independentes:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                <strong>Solicitação do Cliente:</strong> O pedido é formalmente aberto pelo cliente na secção de encomendas, indicando o motivo fundamentado e o IBAN nacional para devolução.
              </li>
              <li>
                <strong>Decisão Administrativa:</strong> A equipa de operações analisa a solicitação, histórico de transferências e motivos técnicos, emitindo uma decisão fundamentada de aprovação ou rejeição.
              </li>
              <li>
                <strong>Execução Financeira:</strong> Se aprovado, a tesouraria processa o estorno via transferência bancária e regista a referência oficial do comprovativo.
              </li>
            </ol>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              3. Revogação de Acesso
            </h2>
            <p>
              Após a confirmação da devolução bancária, o direito de acesso ao ativo digital (concessão na biblioteca e matrículas em cursos) é permanentemente revogado na conta do utilizador.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
