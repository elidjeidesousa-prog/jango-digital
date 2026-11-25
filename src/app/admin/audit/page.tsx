"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, ShieldCheck, Clock, FileText } from "lucide-react";

interface AuditEntry {
  id: string;
  action: string;
  resource: string;
  resourceId: string;
  userId: string;
  userEmail: string;
  ipAddress: string;
  timestamp: string;
  details: string;
}

const mockAuditLogs: AuditEntry[] = [
  {
    id: "aud-1",
    action: "USER_REGISTERED",
    resource: "users",
    resourceId: "usr-491",
    userId: "usr-491",
    userEmail: "novo.cliente@exemplo.ao",
    ipAddress: "197.149.24.12 (Luanda)",
    timestamp: "2026-11-25 14:35:10",
    details: "Novo registo efetuado com sucesso via formulário público.",
  },
  {
    id: "aud-2",
    action: "PAYMENT_CONFIRMED",
    resource: "orders",
    resourceId: "JD-2026-1049",
    userId: "admin-local-1",
    userEmail: "admin@jango.ao",
    ipAddress: "102.68.14.88 (Luanda)",
    timestamp: "2026-11-25 14:10:04",
    details: "Validação manual de transferência bancária no valor de 11.500,00 Kz.",
  },
  {
    id: "aud-3",
    action: "DOWNLOAD_TOKEN_GENERATED",
    resource: "deliveries",
    resourceId: "tok-8820",
    userId: "system",
    userEmail: "sistema@jango.ao",
    ipAddress: "127.0.0.1",
    timestamp: "2026-11-25 14:10:05",
    details: "Token HMAC-SHA256 gerado com TTL de 30 minutos e limite de 5 downloads.",
  },
  {
    id: "aud-4",
    action: "COUPON_CREATED",
    resource: "coupons",
    resourceId: "JANGO10",
    userId: "admin-local-1",
    userEmail: "admin@jango.ao",
    ipAddress: "102.68.14.88 (Luanda)",
    timestamp: "2026-11-25 12:00:22",
    details: "Cupão de desconto de 10% criado com limite de 100 utilizações.",
  },
];

export default function AdminAuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Auditoria de Segurança (Audit Logs)
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Registo imutável de ações sensíveis, confirmações de pagamento, acessos e alterações contratuais.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b border-gray-100 py-4">
          <CardTitle className="text-base text-jango-green flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" /> Eventos Registados
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Timestamp (Luanda)</th>
                  <th className="py-3 px-4">Ação</th>
                  <th className="py-3 px-4">Recurso</th>
                  <th className="py-3 px-4">Utilizador / IP</th>
                  <th className="py-3 px-4">Detalhes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockAuditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-gray-600 whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <Badge variant="outline" className="font-mono text-[10px] bg-slate-100 text-slate-800 border-slate-300">
                        {log.action}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-jango-green whitespace-nowrap">
                      {log.resource} / {log.resourceId}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-gray-800">{log.userEmail}</div>
                      <div className="text-[11px] text-gray-400 font-mono">{log.ipAddress}</div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 leading-relaxed">
                      {log.details}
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
