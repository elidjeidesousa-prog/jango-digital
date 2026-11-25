"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  HelpCircle,
  Mail,
  Phone,
  Clock,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  FileText,
  ArrowRight,
} from "lucide-react";

export default function PublicSupportPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Cabeçalho */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <Badge variant="outline" className="bg-jango-beige text-jango-green border-jango-gold/40 text-xs">
          Apoio ao Cliente • Luanda, Angola
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-jango-green">
          Como podemos ajudar?
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          Tem dúvidas sobre compras, downloads, cursos ou validação de pagamentos? A nossa equipa de suporte local está à sua disposição.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Coluna de Contactos e Horários */}
        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-base text-jango-green flex items-center gap-2">
                <Clock className="w-4 h-4 text-jango-gold" /> Horário de Atendimento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-gray-600">
              <p><strong>Segunda a Sexta-feira:</strong> 08h00 às 18h00</p>
              <p><strong>Sábados:</strong> 09h00 às 13h00</p>
              <p className="text-[11px] text-gray-500 pt-1">
                Fuso horário: África/Luanda (WAT / GMT+1).
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-base text-jango-green flex items-center gap-2">
                <Mail className="w-4 h-4 text-jango-gold" /> Canais Oficiais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-gray-600">
              <div>
                <span className="text-gray-500 block">Correio Eletrónico:</span>
                <strong className="text-jango-soft-black">suporte@jango.ao</strong>
              </div>
              <div>
                <span className="text-gray-500 block">Atendimento Multicaixa / Comprovativos:</span>
                <strong className="text-jango-soft-black">pagamentos@jango.ao</strong>
              </div>
              <div className="pt-2">
                <Link href="/customer/support" className="text-xs font-semibold text-jango-green hover:underline flex items-center gap-1">
                  Abrir Ticket Interno na Conta <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formulário de Contacto */}
        <div className="md:col-span-2">
          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl text-jango-green">Envie-nos uma Mensagem</CardTitle>
              <CardDescription>
                Respondemos habitualmente em menos de 2 horas dentro do horário de expediente.
              </CardDescription>
            </CardHeader>

            <CardContent>
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-jango-green">
                    Mensagem Enviada com Sucesso!
                  </h3>
                  <p className="text-xs text-gray-600 max-w-md mx-auto">
                    Recebemos o seu pedido. A nossa equipa entrará em contacto através do endereço de email facultado.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setSubject("");
                      setMessage("");
                    }}
                    className="text-xs mt-4"
                  >
                    Enviar Outra Mensagem
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700" htmlFor="name">
                        Nome Completo *
                      </label>
                      <Input
                        id="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ex.: Manuel dos Santos"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700" htmlFor="email">
                        Endereço de Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu.email@exemplo.ao"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700" htmlFor="order">
                        Número da Encomenda (Opcional)
                      </label>
                      <Input
                        id="order"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}
                        placeholder="Ex.: JD-2026-1049"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700" htmlFor="subject">
                        Assunto do Contacto *
                      </label>
                      <Input
                        id="subject"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Ex.: Dúvida sobre download de ficheiro"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700" htmlFor="message">
                      Descrição Detalhada *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Explique detalhadamente a sua dúvida ou ocorrência..."
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="secondary"
                    disabled={loading}
                    className="w-full sm:w-auto font-bold text-xs px-6 py-2.5"
                  >
                    {loading ? "A enviar..." : "Enviar Mensagem"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
