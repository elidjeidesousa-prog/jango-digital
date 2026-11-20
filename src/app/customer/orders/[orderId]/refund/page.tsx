"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, RotateCcw, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function OrderRefundPage({
  params,
}: {
  params: { orderId: string };
}) {
  const [reason, setReason] = useState("");
  const [iban, setIban] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.length < 10) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link
        href="/customer/orders"
        className="text-xs font-semibold text-jango-green hover:text-jango-gold inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Voltar às Encomendas
      </Link>

      <div className="space-y-1">
        <h1 className="text-2xl font-heading font-bold text-jango-green">
          Solicitar Reembolso
        </h1>
        <p className="text-xs text-gray-600">
          Submeta o seu pedido de reembolso para análise da equipa administrativa.
        </p>
      </div>

      <Card>
        {submitted ? (
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-heading font-bold text-jango-green">
              Pedido de Reembolso Submetido!
            </h2>
            <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
              O seu pedido foi registado e está em análise. A nossa equipa verificará a conformidade com a Política de Reembolso e notificará a decisão.
            </p>
            <div className="pt-2">
              <Link href="/customer/orders">
                <Button variant="default" size="sm" className="text-xs">
                  Voltar às Encomendas
                </Button>
              </Link>
            </div>
          </CardContent>
        ) : (
          <form onSubmit={handleSubmit}>
            <CardHeader className="border-b border-gray-100 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-jango-green" /> Formulário de Pedido
              </CardTitle>
            </CardHeader>

            <CardContent className="p-5 space-y-4">
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
                <div className="space-y-1 leading-relaxed">
                  <strong className="font-bold block">Política de Reembolso de Produtos Digitais</strong>
                  <p>
                    A submissão do pedido não executa a devolução imediata. Apenas produtos dentro do prazo elegível e sem violações de termos são aprovados. Em caso de aprovação, os acessos à biblioteca são revogados após a devolução.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="reason">
                  Motivo da Solicitação *
                </label>
                <textarea
                  id="reason"
                  rows={4}
                  required
                  placeholder="Descreva claramente o motivo pelo qual está a solicitar o reembolso..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full rounded-md border border-gray-300 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-jango-green"
                />
                <span className="text-[10px] text-gray-400">Mínimo de 10 caracteres.</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="iban">
                  IBAN para Transferência da Devolução (Angola) *
                </label>
                <Input
                  id="iban"
                  required
                  placeholder="AO06 0000 0000 0000 0000 0000 0"
                  value={iban}
                  onChange={(e) => setIban(e.target.value)}
                />
              </div>
            </CardContent>

            <CardFooter className="p-5 pt-0">
              <Button type="submit" size="sm" variant="destructive" className="w-full sm:w-auto text-xs font-bold">
                Submeter Pedido de Reembolso
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
}
