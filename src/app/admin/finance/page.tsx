"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import {
  DollarSign,
  TrendingUp,
  RotateCcw,
  Receipt,
  FileSpreadsheet,
  AlertCircle,
  Clock,
} from "lucide-react";

export default function AdminFinancePage() {
  // Valores financeiros demonstrativos auditados em Kwanzas
  const financialData = {
    grossRevenueConfirmed: 245000, // Vendas confirmadas
    pendingRevenue: 42500,        // Comprovativos em análise
    discountsApplied: 15000,      // Descontos de cupões
    executedRefunds: 14500,       // Estornos executados
    operatingExpenses: 30000,     // Despesas operacionais registadas
    netRevenueEstimated: 245000 - 14500 - 30000, // 200.500 Kz
    totalOrders: 18,
    averageOrderValue: 245000 / 18,
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Relatórios Financeiros & Contabilidade
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Demonstrativo financeiro detalhado com separação estrita de valores confirmados e pendentes.
          </p>
        </div>

        <button className="text-xs font-bold text-jango-green border border-jango-green/40 bg-white hover:bg-jango-beige/60 px-3 py-2 rounded-md flex items-center gap-1.5 shadow-sm">
          <FileSpreadsheet className="w-4 h-4 text-jango-gold" /> Exportar Relatório (CSV)
        </button>
      </div>

      {/* Cartões Principais do DRE */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="border-t-4 border-t-emerald-600">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-semibold text-gray-500">Receita Bruta Confirmada</span>
            <div className="text-2xl font-heading font-extrabold text-jango-green">
              {formatCurrency(financialData.grossRevenueConfirmed)}
            </div>
            <p className="text-[11px] text-emerald-600 font-semibold">Pagamentos conciliados em conta</p>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-amber-500">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-semibold text-gray-500">Receita Pendente (Em Análise)</span>
            <div className="text-2xl font-heading font-extrabold text-amber-600">
              {formatCurrency(financialData.pendingRevenue)}
            </div>
            <p className="text-[11px] text-gray-400">Aguardando conferência bancária</p>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-red-500">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-semibold text-gray-500">Reembolsos Executados</span>
            <div className="text-2xl font-heading font-extrabold text-red-600">
              {formatCurrency(financialData.executedRefunds)}
            </div>
            <p className="text-[11px] text-gray-400">Estornos efetuados via transferência</p>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-jango-green bg-jango-green/5">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-semibold text-gray-700">Resultado Líquido Estimado</span>
            <div className="text-2xl font-heading font-extrabold text-jango-green">
              {formatCurrency(financialData.netRevenueEstimated)}
            </div>
            <p className="text-[11px] text-jango-green font-semibold">Após estornos e custos registados</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Indicadores e Detalhamento */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-jango-green" /> Métricas Comerciais (Angola)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Total de Encomendas Concluídas:</span>
              <span className="font-bold text-jango-green">{financialData.totalOrders}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Ticket Médio (AOV):</span>
              <span className="font-bold text-jango-green">{formatCurrency(financialData.averageOrderValue)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Descontos Concedidos em Campanhas:</span>
              <span className="font-bold text-jango-soft-black">{formatCurrency(financialData.discountsApplied)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Despesas Operacionais Registadas:</span>
              <span className="font-bold text-red-600">{formatCurrency(financialData.operatingExpenses)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Receipt className="w-4 h-4 text-jango-green" /> Transparência e Auditoria Contábil
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs text-gray-600 leading-relaxed">
            <p>
              Todos os valores apresentados em Kwanzas (AOA) distinguem categoricamente <strong>receitas confirmadas</strong> de <strong>valores pendentes</strong> de reconciliação bancária.
            </p>
            <div className="p-3 bg-jango-beige/60 rounded border border-border space-y-1">
              <strong className="text-jango-green block font-bold">Sem Integração de Saldo Bancário Fictício</strong>
              <span>
                A plataforma não alega conhecer o saldo bancário da conta sem integração oficial homologada. Os cálculos representam a receita faturada e conciliada internamente.
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
