"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { Check, X, FileText, Clock, AlertTriangle, ShieldCheck } from "lucide-react";

export default function AdminPaymentsPage() {
  const [filter, setFilter] = useState<"ALL" | "AWAITING" | "PAID">("AWAITING");

  // Dados demonstrativos auditados para a fila de pagamentos
  const [queue, setQueue] = useState([
    {
      id: "pay-1",
      orderNumber: "JD-2026-00001",
      customerName: "Manuel António da Silva",
      customerEmail: "manuel.silva@exemplo.ao",
      amount: 14500,
      referenceCode: "JD-2026-00001",
      paymentMethod: "BANK_TRANSFER",
      status: "AWAITING_VERIFICATION",
      submittedAt: "20 Nov 2026, 14:10 WAT",
      proofFilename: "comprovativo_bfa_14500.pdf",
    },
  ]);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleDecision = (id: string, decision: "APPROVED" | "REJECTED") => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: decision === "APPROVED" ? "PAID" : "FAILED" }
          : item
      )
    );

    if (decision === "APPROVED") {
      setFeedback("Pagamento aprovado! Concessão de produtos digitais efetuada na biblioteca do cliente.");
    } else {
      setFeedback("Pagamento rejeitado. Motivo registado no histórico de auditoria.");
    }

    setTimeout(() => setFeedback(null), 4000);
  };

  const filteredQueue = queue.filter((item) => {
    if (filter === "AWAITING") return item.status === "AWAITING_VERIFICATION";
    if (filter === "PAID") return item.status === "PAID";
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Verificação de Pagamentos & Comprovativos
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Reconciliação manual de transferências bancárias e Multicaixa Express em Angola.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={filter === "AWAITING" ? "default" : "outline"}
            onClick={() => setFilter("AWAITING")}
            className="text-xs"
          >
            Aguardando Verificação
          </Button>
          <Button
            size="sm"
            variant={filter === "ALL" ? "default" : "outline"}
            onClick={() => setFilter("ALL")}
            className="text-xs"
          >
            Todos os Pagamentos
          </Button>
        </div>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {filteredQueue.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-3 max-w-md mx-auto">
            <Clock className="w-10 h-10 text-gray-400 mx-auto" />
            <h2 className="text-base font-heading font-bold text-jango-green">
              Fila de reconciliação vazia
            </h2>
            <p className="text-xs text-gray-500">
              Não existem pagamentos pendentes de verificação para o filtro selecionado.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredQueue.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-gray-500">Encomenda:</span>
                    <span className="font-heading font-bold text-sm text-jango-green">{item.orderNumber}</span>
                    <Badge variant={item.status === "PAID" ? "success" : "warning"}>
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-700">
                    Cliente: <strong>{item.customerName}</strong> ({item.customerEmail})
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Submetido a: {item.submittedAt}</p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-gray-500 block">Valor a Conferir:</span>
                  <span className="text-xl font-heading font-extrabold text-jango-green">
                    {formatCurrency(item.amount)}
                  </span>
                  <span className="text-[11px] text-gray-400 block font-mono">Ref: {item.referenceCode}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded-md border border-gray-200">
                  <FileText className="w-4 h-4 text-jango-green" />
                  <span>Comprovativo Anexado: <strong>{item.proofFilename}</strong></span>
                  <button className="text-jango-gold hover:underline font-semibold ml-2">
                    Visualizar Ficheiro
                  </button>
                </div>

                {item.status === "AWAITING_VERIFICATION" && (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleDecision(item.id, "APPROVED")}
                      className="text-xs flex items-center gap-1.5 font-bold bg-emerald-700 hover:bg-emerald-800"
                    >
                      <Check className="w-4 h-4" /> Aprovar e Liberar Produtos
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDecision(item.id, "REJECTED")}
                      className="text-xs text-red-600 border-red-200 hover:bg-red-50 flex items-center gap-1.5"
                    >
                      <X className="w-4 h-4" /> Rejeitar
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Regra de Reconciliação */}
      <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-gray-600 text-xs flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Aviso de Auditoria:</strong> A conferência de comprovativos exige a verificação prévia do extrato bancário oficial ou terminal Express da empresa. Todas as decisões de aprovação ou rejeição são permanentemente auditadas com o registo do operador responsável.
        </p>
      </div>
    </div>
  );
}
