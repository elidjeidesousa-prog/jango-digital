"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { LifeBuoy, Send, MessageSquare, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default function CustomerSupportPage() {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("PAGAMENTO");
  const [message, setMessage] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const [tickets, setTickets] = useState([
    {
      id: "tc-1",
      ticketNumber: "TC-2026-00001",
      subject: "Dúvida sobre envio do comprovativo de transferência BFA",
      category: "PAGAMENTO",
      status: "RESOLVED",
      createdAt: "18 Nov 2026",
      updatedAt: "19 Nov 2026",
    },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;

    const newTicketNum = `TC-2026-0000${tickets.length + 1}`;
    setTickets((prev) => [
      {
        id: `tc-${Date.now()}`,
        ticketNumber: newTicketNum,
        subject,
        category,
        status: "OPEN",
        createdAt: "Hoje",
        updatedAt: "Hoje",
      },
      ...prev,
    ]);

    setSubmittedTicket(newTicketNum);
    setSubject("");
    setMessage("");
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Suporte e Atendimento
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Abra pedidos de ajuda e esclareça dúvidas sobre pagamentos, acessos ou cursos.
          </p>
        </div>

        <div className="text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
          Horário de Atendimento: 08h - 18h (WAT / Luanda)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Formulário de Novo Pedido */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="border-b border-gray-100 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <LifeBuoy className="w-4 h-4 text-jango-green" /> Abrir Novo Pedido de Suporte
              </CardTitle>
            </CardHeader>

            {submittedTicket ? (
              <CardContent className="p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-base text-jango-green">
                  Pedido Registado com Sucesso!
                </h3>
                <p className="text-xs text-gray-600 max-w-md mx-auto">
                  O seu pedido <strong>{submittedTicket}</strong> foi encaminhado para a nossa equipa. Responderemos com a maior brevidade.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSubmittedTicket(null)}
                  className="text-xs mt-2"
                >
                  Criar Outro Pedido
                </Button>
              </CardContent>
            ) : (
              <form onSubmit={handleSubmit}>
                <CardContent className="p-5 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700" htmlFor="subject">
                      Assunto do Pedido *
                    </label>
                    <Input
                      id="subject"
                      required
                      placeholder="Ex: Dúvida sobre o download do eBook de Finanças"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700" htmlFor="category">
                      Categoria do Problema
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs text-jango-soft-black focus:outline-none focus:ring-2 focus:ring-jango-green"
                    >
                      <option value="PAGAMENTO">Pagamentos & Transferências</option>
                      <option value="DOWNLOAD">Download & Acesso a Ficheiros</option>
                      <option value="CURSOS">Cursos & Aulas</option>
                      <option value="GERAL">Dúvidas Gerais ou Sugestões</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700" htmlFor="message">
                      Descrição Detalhada *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Descreva o que ocorreu com o máximo de detalhes possível..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-md border border-gray-300 bg-white p-3 text-xs text-jango-soft-black focus:outline-none focus:ring-2 focus:ring-jango-green"
                    />
                  </div>
                </CardContent>

                <CardFooter className="p-5 pt-0">
                  <Button type="submit" size="sm" variant="secondary" className="w-full sm:w-auto font-bold text-xs flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5" /> Enviar Pedido de Suporte
                  </Button>
                </CardFooter>
              </form>
            )}
          </Card>

          {/* Histórico de Pedidos */}
          <Card>
            <CardHeader className="border-b border-gray-100 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-jango-green" /> Meus Pedidos Anteriores
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-gray-100">
              {tickets.map((t) => (
                <div key={t.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-xs text-jango-green">
                        {t.ticketNumber}
                      </span>
                      <Badge variant={t.status === "RESOLVED" ? "success" : "warning"}>
                        {t.status}
                      </Badge>
                    </div>
                    <p className="text-xs font-medium text-gray-800">{t.subject}</p>
                    <span className="text-[10px] text-gray-400">Criado a {t.createdAt}</span>
                  </div>

                  <Button size="sm" variant="outline" className="text-xs shrink-0">
                    Ver Resposta
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Canais Diretos */}
        <div className="space-y-4">
          <Card className="p-5 space-y-3">
            <h3 className="font-heading font-bold text-sm text-jango-green">
              Canais Oficiais de Apoio
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Pode também contactar-nos diretamente através dos nossos canais de apoio dedicados:
            </p>
            <div className="space-y-2 text-xs text-gray-700 pt-2 border-t border-gray-100">
              <p><strong>Email:</strong> suporte@jangodigital.ao</p>
              <p><strong>Localização:</strong> Luanda, Angola</p>
              <p><strong>Tempo Médio de Resposta:</strong> Menos de 4 horas em dias úteis</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
