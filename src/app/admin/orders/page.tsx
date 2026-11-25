"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingBag,
  Search,
  CheckCircle2,
  Clock,
  RotateCcw,
  ExternalLink,
  Eye,
} from "lucide-react";

interface OrderSummary {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  paymentMethod: string;
  status: "PENDING" | "PAID" | "DELIVERED" | "REFUNDED";
  createdAt: string;
}

const mockOrders: OrderSummary[] = [
  {
    id: "ord-1",
    orderNumber: "JD-2026-1049",
    customerName: "Manuel Gonçalves",
    customerEmail: "manuel.g@exemplo.ao",
    totalAmount: 11500,
    paymentMethod: "MULTICAIXA_EXPRESS",
    status: "DELIVERED",
    createdAt: "2026-11-25 14:10",
  },
  {
    id: "ord-2",
    orderNumber: "JD-2026-1048",
    customerName: "Ana Maria Cassoma",
    customerEmail: "ana.cassoma@empresa.co.ao",
    totalAmount: 22000,
    paymentMethod: "BANK_TRANSFER",
    status: "PAID",
    createdAt: "2026-11-25 12:45",
  },
  {
    id: "ord-3",
    orderNumber: "JD-2026-1047",
    customerName: "João Pedro Kiala",
    customerEmail: "joao.kiala@gmail.com",
    totalAmount: 9500,
    paymentMethod: "MULTICAIXA_EXPRESS",
    status: "PENDING",
    createdAt: "2026-11-25 11:20",
  },
  {
    id: "ord-4",
    orderNumber: "JD-2026-1046",
    customerName: "Teresa dos Santos",
    customerEmail: "teresa.santos@exemplo.ao",
    totalAmount: 14000,
    paymentMethod: "BANK_TRANSFER",
    status: "DELIVERED",
    createdAt: "2026-11-24 16:30",
  },
  {
    id: "ord-5",
    orderNumber: "JD-2026-1045",
    customerName: "Carlos Bango",
    customerEmail: "carlos.bango@startup.ao",
    totalAmount: 19500,
    paymentMethod: "MULTICAIXA_EXPRESS",
    status: "REFUNDED",
    createdAt: "2026-11-23 09:15",
  },
];

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState<string>("ALL");

  const filteredOrders = mockOrders.filter((order) => {
    if (filter === "ALL") return true;
    return order.status === filter;
  });

  const getStatusBadge = (status: OrderSummary["status"]) => {
    switch (status) {
      case "DELIVERED":
        return <Badge variant="outline" className="bg-emerald-50 text-emerald-800 border-emerald-300">Entregue</Badge>;
      case "PAID":
        return <Badge variant="outline" className="bg-blue-50 text-blue-800 border-blue-300">Pago</Badge>;
      case "PENDING":
        return <Badge variant="outline" className="bg-amber-50 text-amber-800 border-amber-300">Pendente</Badge>;
      case "REFUNDED":
        return <Badge variant="outline" className="bg-rose-50 text-rose-800 border-rose-300">Reembolsado</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Gestão de Encomendas
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Supervisão de pedidos, estados de validação e emissão de comprovativos de compra.
          </p>
        </div>
      </div>

      {/* Filtros rápidos */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {["ALL", "PENDING", "PAID", "DELIVERED", "REFUNDED"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              filter === f
                ? "bg-jango-green text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {f === "ALL" && "Todas as Encomendas"}
            {f === "PENDING" && "Pendentes"}
            {f === "PAID" && "Pagas (Aguardando Entrega)"}
            {f === "DELIVERED" && "Entregues"}
            {f === "REFUNDED" && "Reembolsadas"}
          </button>
        ))}
      </div>

      {/* Tabela de Encomendas */}
      <Card>
        <CardHeader className="border-b border-gray-100 py-4">
          <CardTitle className="text-base text-jango-green">
            Listagem de Pedidos ({filteredOrders.length})
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">N.º Encomenda</th>
                  <th className="py-3 px-4">Cliente</th>
                  <th className="py-3 px-4">Data & Hora</th>
                  <th className="py-3 px-4">Total (AOA)</th>
                  <th className="py-3 px-4">Método</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-jango-soft-black">
                      {order.orderNumber}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-900">{order.customerName}</div>
                      <div className="text-[11px] text-gray-500">{order.customerEmail}</div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                      {order.createdAt}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-jango-green whitespace-nowrap">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 whitespace-nowrap">
                      {order.paymentMethod === "MULTICAIXA_EXPRESS" ? "Multicaixa Express" : "Transferência Bancária"}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Link href="/admin/payments">
                        <Button variant="ghost" size="sm" className="text-xs text-jango-green flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" /> Detalhes
                        </Button>
                      </Link>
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
