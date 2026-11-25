"use client";

import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DownloadCloud, ShieldCheck, Clock, CheckCircle2, RefreshCw } from "lucide-react";

interface DeliveryLog {
  id: string;
  orderNumber: string;
  customerEmail: string;
  productTitle: string;
  downloadCount: number;
  maxDownloads: number;
  expiresInMinutes: number;
  status: "ACTIVE" | "EXPIRED" | "DOWNLOADED";
}

const mockDeliveries: DeliveryLog[] = [
  {
    id: "del-1",
    orderNumber: "JD-2026-1049",
    customerEmail: "manuel.g@exemplo.ao",
    productTitle: "Guia de Gestão Financeira para Pequenas Empresas em Angola",
    downloadCount: 1,
    maxDownloads: 5,
    expiresInMinutes: 28,
    status: "ACTIVE",
  },
  {
    id: "del-2",
    orderNumber: "JD-2026-1046",
    customerEmail: "teresa.santos@exemplo.ao",
    productTitle: "Manual Jurídico de Contratos Comerciais e Laborais em Angola",
    downloadCount: 5,
    maxDownloads: 5,
    expiresInMinutes: 0,
    status: "DOWNLOADED",
  },
  {
    id: "del-3",
    orderNumber: "JD-2026-1038",
    customerEmail: "antonio.nobre@exemplo.ao",
    productTitle: "Pacote Profissional de Planilhas: Fluxo de Caixa e Orçamento",
    downloadCount: 0,
    maxDownloads: 5,
    expiresInMinutes: 0,
    status: "EXPIRED",
  },
];

export default function AdminDeliveriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Entregas Digitais & Tokens de Download
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Supervisão de links temporários com HMAC-SHA256, limites de download e renovação de acesso.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-emerald-800">Tokens Ativos</span>
              <div className="text-2xl font-bold text-emerald-900 mt-1">14</div>
            </div>
            <DownloadCloud className="w-8 h-8 text-emerald-600" />
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-amber-800">TTL Padrão por Token</span>
              <div className="text-2xl font-bold text-amber-900 mt-1">30 min</div>
            </div>
            <Clock className="w-8 h-8 text-amber-600" />
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-blue-800">Limite de Descarregamentos</span>
              <div className="text-2xl font-bold text-blue-900 mt-1">5 por link</div>
            </div>
            <ShieldCheck className="w-8 h-8 text-blue-600" />
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Entregas */}
      <Card>
        <CardHeader className="border-b border-gray-100 py-4">
          <CardTitle className="text-base text-jango-green">
            Histórico de Links Gerados
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Encomenda</th>
                  <th className="py-3 px-4">Destinatário</th>
                  <th className="py-3 px-4">Produto</th>
                  <th className="py-3 px-4">Descarregamentos</th>
                  <th className="py-3 px-4">Expiração</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockDeliveries.map((del) => (
                  <tr key={del.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-jango-green">
                      {del.orderNumber}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-800">
                      {del.customerEmail}
                    </td>
                    <td className="py-3.5 px-4 text-gray-700 max-w-xs truncate">
                      {del.productTitle}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-gray-700">
                      {del.downloadCount} / {del.maxDownloads}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                      {del.status === "ACTIVE" ? `${del.expiresInMinutes} minutos` : "Expirado"}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {del.status === "ACTIVE" && (
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-800 border-emerald-300">Válido</Badge>
                      )}
                      {del.status === "DOWNLOADED" && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-800 border-blue-300">Concluído</Badge>
                      )}
                      {del.status === "EXPIRED" && (
                        <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-300">Expirado</Badge>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Button variant="outline" size="sm" className="text-[11px] h-7 flex items-center gap-1">
                        <RefreshCw className="w-3 h-3" /> Reemitir Link
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
