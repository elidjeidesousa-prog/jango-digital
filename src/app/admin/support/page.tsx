"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Check, Clock, User, Reply, AlertCircle } from "lucide-react";

export default function AdminSupportPage() {
  const [filter, setFilter] = useState<"ALL" | "OPEN">("OPEN");

  const [tickets, setTickets] = useState([
    {
      id: "tc-1",
      ticketNumber: "TC-2026-00001",
      customerName: "Manuel António da Silva",
      customerEmail: "manuel.silva@exemplo.ao",
      category: "PAGAMENTO",
      subject: "Dúvida sobre envio do comprovativo de transferência BFA",
      message: "Enviei o valor de 14.500 Kz por transferência BFA e gostaria de saber quando o acesso será liberado.",
      status: "OPEN",
      createdAt: "Hoje às 14:20 WAT",
    },
  ]);

  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const handleResolve = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "RESOLVED" } : t))
    );
    setActiveReplyId(null);
    setReplyText("");
  };

  const filteredTickets = tickets.filter((t) => {
    if (filter === "OPEN") return t.status === "OPEN";
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Gestão de Suporte & Atendimento ao Cliente
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Fila de tickets, esclarecimento de dúvidas operacionais e histórico de atendimento.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={filter === "OPEN" ? "default" : "outline"}
            onClick={() => setFilter("OPEN")}
            className="text-xs"
          >
            Abertos ({tickets.filter((t) => t.status === "OPEN").length})
          </Button>
          <Button
            size="sm"
            variant={filter === "ALL" ? "default" : "outline"}
            onClick={() => setFilter("ALL")}
            className="text-xs"
          >
            Todos os Tickets
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredTickets.length === 0 ? (
          <Card className="text-center py-16 px-4">
            <CardContent className="space-y-2 max-w-md mx-auto text-gray-500">
              <Check className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
              <h2 className="text-base font-heading font-bold text-jango-green">
                Sem pedidos pendentes
              </h2>
              <p className="text-xs">Todos os tickets de clientes foram atendidos.</p>
            </CardContent>
          </Card>
        ) : (
          filteredTickets.map((t) => (
            <Card key={t.id} className="p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-heading font-bold text-sm text-jango-green">
                    {t.ticketNumber}
                  </span>
                  <Badge variant={t.status === "RESOLVED" ? "success" : "warning"}>
                    {t.status}
                  </Badge>
                  <span className="text-xs text-gray-400">Categoria: {t.category}</span>
                </div>

                <span className="text-xs text-gray-400">{t.createdAt}</span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-base text-jango-soft-black">
                  {t.subject}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Cliente: <strong>{t.customerName}</strong> ({t.customerEmail})
                </p>
                <div className="mt-3 p-3.5 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-700 leading-relaxed">
                  {t.message}
                </div>
              </div>

              {activeReplyId === t.id ? (
                <div className="space-y-3 pt-2">
                  <textarea
                    rows={3}
                    placeholder="Escreva a resposta oficial para o cliente..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="w-full rounded-md border border-gray-300 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-jango-green"
                  />
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleResolve(t.id)}
                      className="text-xs font-bold"
                    >
                      Enviar Resposta & Resolver Ticket
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setActiveReplyId(null)}
                      className="text-xs"
                    >
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setActiveReplyId(t.id)}
                    className="text-xs flex items-center gap-1.5"
                  >
                    <Reply className="w-3.5 h-3.5" /> Responder ao Cliente
                  </Button>

                  {t.status === "OPEN" && (
                    <button
                      onClick={() => handleResolve(t.id)}
                      className="text-xs text-emerald-700 hover:underline font-semibold"
                    >
                      Marcar como Resolvido
                    </button>
                  )}
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
