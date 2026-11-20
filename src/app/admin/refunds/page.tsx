"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { RotateCcw, Check, X, ShieldAlert, ArrowRight, DollarSign } from "lucide-react";

export default function AdminRefundsPage() {
  const [filter, setFilter] = useState<"PENDING" | "APPROVED" | "ALL">("PENDING");

  const [refundRequests, setRefundRequests] = useState([
    {
      id: "ref-1",
      orderNumber: "JD-2026-00001",
      customerName: "Manuel António da Silva",
      customerEmail: "manuel.silva@exemplo.ao",
      amount: 14500,
      reason: "Incompatibilidade de formato de ficheiro com o dispositivo de leitura.",
      status: "PENDING",
      createdAt: "Hoje às 15:00 WAT",
    },
  ]);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleDecision = (id: string, decision: "APPROVED" | "REJECTED") => {
    setRefundRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: decision } : r))
    );
    setFeedback(
      decision === "APPROVED"
        ? "Solicitação aprovada! Pronto para execução financeira."
        : "Solicitação rejeitada com registo em auditoria."
    );
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleExecute = (id: string) => {
    setRefundRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "EXECUTED" } : r))
    );
    setFeedback("Reembolso executado com sucesso e acessos à biblioteca revogados.");
    setTimeout(() => setFeedback(null), 4000);
  };

  const filtered = refundRequests.filter((r) => {
    if (filter === "PENDING") return r.status === "PENDING";
    if (filter === "APPROVED") return r.status === "APPROVED";
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Gestão de Reembolsos e Estornos
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Análise de pedidos, despacho fundamentado e registo de devoluções financeiras.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={filter === "PENDING" ? "default" : "outline"}
            onClick={() => setFilter("PENDING")}
            className="text-xs"
          >
            Pendentes de Análise ({refundRequests.filter((r) => r.status === "PENDING").length})
          </Button>
          <Button
            size="sm"
            variant={filter === "APPROVED" ? "default" : "outline"}
            onClick={() => setFilter("APPROVED")}
            className="text-xs"
          >
            Aprovados para Estorno
          </Button>
          <Button
            size="sm"
            variant={filter === "ALL" ? "default" : "outline"}
            onClick={() => setFilter("ALL")}
            className="text-xs"
          >
            Todos os Registos
          </Button>
        </div>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          {feedback}
        </div>
      )}

      {filtered.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-2 max-w-md mx-auto text-gray-500">
            <RotateCcw className="w-10 h-10 text-gray-400 mx-auto mb-2" />
            <h2 className="text-base font-heading font-bold text-jango-green">
              Sem solicitações para o filtro
            </h2>
            <p className="text-xs">Não existem pedidos de reembolso pendentes de ação.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <Card key={item.id} className="p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-gray-500">Encomenda:</span>
                    <span className="font-heading font-bold text-sm text-jango-green">{item.orderNumber}</span>
                    <Badge
                      variant={
                        item.status === "EXECUTED"
                          ? "success"
                          : item.status === "APPROVED"
                          ? "secondary"
                          : "warning"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-700">
                    Cliente: <strong>{item.customerName}</strong> ({item.customerEmail})
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Criado a: {item.createdAt}</p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-gray-500 block">Valor Solicitado:</span>
                  <span className="text-xl font-heading font-extrabold text-jango-green">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-gray-700 block mb-1">
                  Justificação Apresentada pelo Cliente:
                </span>
                <p className="p-3 bg-gray-50 rounded border border-gray-200 text-xs text-gray-700 leading-relaxed">
                  {item.reason}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-[11px] text-gray-400">
                  Operação sujeita a registo de auditoria imutável.
                </span>

                <div className="flex items-center gap-2">
                  {item.status === "PENDING" && (
                    <>
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleDecision(item.id, "APPROVED")}
                        className="text-xs font-bold flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" /> Aprovar Pedido
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDecision(item.id, "REJECTED")}
                        className="text-xs text-red-600 border-red-200 hover:bg-red-50 flex items-center gap-1.5"
                      >
                        <X className="w-3.5 h-3.5" /> Rejeitar
                      </Button>
                    </>
                  )}

                  {item.status === "APPROVED" && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleExecute(item.id)}
                      className="text-xs font-bold flex items-center gap-1.5"
                    >
                      <DollarSign className="w-3.5 h-3.5" /> Registar Execução do Estorno Bancário
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
