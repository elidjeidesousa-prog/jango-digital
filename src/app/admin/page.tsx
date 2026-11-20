import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import {
  DollarSign,
  ShoppingBag,
  Clock,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Cabeçalho do Painel */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Jango Control Center
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Visão geral das vendas, fila de pagamentos e operações comerciais em Angola.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin/payments">
            <Button size="sm" variant="secondary" className="font-bold text-xs flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Fila de Verificação
            </Button>
          </Link>
          <Link href="/admin/products/new">
            <Button size="sm" variant="default" className="text-xs">
              + Novo Produto
            </Button>
          </Link>
        </div>
      </div>

      {/* Cartões de Indicadores Financeiros e Operacionais */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-semibold">Vendas Confirmadas</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-heading font-extrabold text-jango-green">
              {formatCurrency(0)}
            </div>
            <p className="text-[11px] text-gray-400">Total líquido conciliado</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-semibold">Pagamentos Pendentes</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-heading font-extrabold text-amber-600">
              {formatCurrency(0)}
            </div>
            <p className="text-[11px] text-gray-400">Aguardando conferência bancária</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-semibold">Total de Encomendas</span>
              <ShoppingBag className="w-4 h-4 text-jango-green" />
            </div>
            <div className="text-2xl font-heading font-extrabold text-jango-green">
              0
            </div>
            <p className="text-[11px] text-gray-400">0 concluídas | 0 pendentes</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-gray-500">
              <span className="text-xs font-semibold">Integridade & Entregas</span>
              <ShieldCheck className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-heading font-extrabold text-emerald-700">
              100%
            </div>
            <p className="text-[11px] text-emerald-600 font-semibold">Sem falhas de entrega</p>
          </CardContent>
        </Card>
      </div>

      {/* Fila de Ações Urgentes: Pagamentos por Verificar */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg">Fila de Reconciliação Bancária</CardTitle>
            <p className="text-xs text-gray-500 mt-1">
              Comprovativos de transferência submetidos por clientes para conferência em Angola.
            </p>
          </div>
          <Link href="/admin/payments" className="text-xs text-jango-gold hover:underline font-bold flex items-center gap-1">
            Ver Fila Completa <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </CardHeader>
        <CardContent>
          <div className="py-8 text-center text-xs text-gray-500 border border-dashed border-gray-200 rounded-lg">
            Nenhum comprovativo de transferência bancária pendente de validação no momento.
          </div>
        </CardContent>
      </Card>

      {/* Regras Operacionais e Auditoria */}
      <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-3">
        <CheckCircle className="w-5 h-5 shrink-0 text-emerald-700 mt-0.5" />
        <div className="space-y-1">
          <strong className="font-bold block text-emerald-900">Proteção de Autoridade do Titular (Role OWNER)</strong>
          <p className="text-emerald-800 leading-relaxed">
            As operações críticas (alteração de papéis RBAC, exclusão de utilizadores e configurações bancárias) são estritamente auditadas em registos imutáveis. O cargo de Proprietário (OWNER) está protegido contra rebaixamento por outros administradores.
          </p>
        </div>
      </div>
    </div>
  );
}
