"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { Tag, Plus, Check, Clock, AlertCircle } from "lucide-react";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState([
    {
      id: "coup-1",
      code: "BEMVINDO10",
      discountType: "PERCENTAGE",
      discountValue: 10,
      currentUses: 14,
      maxUses: 100,
      minOrderValue: 10000,
      validUntil: "31 Dez 2026",
      isActive: true,
    },
    {
      id: "coup-2",
      code: "JANGO5000",
      discountType: "FIXED",
      discountValue: 5000,
      currentUses: 8,
      maxUses: 50,
      minOrderValue: 20000,
      validUntil: "15 Jan 2027",
      isActive: true,
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newType, setNewType] = useState<"PERCENTAGE" | "FIXED">("PERCENTAGE");
  const [newValue, setNewValue] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode || !newValue) return;

    const created = {
      id: `coup-${Date.now()}`,
      code: newCode.toUpperCase().trim(),
      discountType: newType,
      discountValue: Number(newValue),
      currentUses: 0,
      maxUses: 100,
      minOrderValue: 0,
      validUntil: "Indeterminado",
      isActive: true,
    };

    setCoupons((prev) => [created, ...prev]);
    setShowCreateModal(false);
    setNewCode("");
    setNewValue("");
    setFeedback(`Cupão ${created.code} criado com sucesso!`);
    setTimeout(() => setFeedback(null), 4000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Cupões de Desconto & Campanhas
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Gestão de códigos promocionais com cálculo estrito no servidor em Kwanzas (AOA).
          </p>
        </div>

        <Button
          size="sm"
          variant="secondary"
          onClick={() => setShowCreateModal(true)}
          className="text-xs font-bold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Criar Novo Cupão
        </Button>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          {feedback}
        </div>
      )}

      {showCreateModal && (
        <Card className="p-5 border-2 border-jango-gold/40">
          <CardHeader className="p-0 pb-4 mb-4 border-b border-gray-100">
            <CardTitle className="text-base flex items-center gap-2">
              <Tag className="w-4 h-4 text-jango-green" /> Novo Código Promocional
            </CardTitle>
          </CardHeader>
          <form onSubmit={handleCreateCoupon} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">Código do Cupão *</label>
                <Input
                  required
                  placeholder="EX: PROMO20"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">Tipo de Desconto</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as "PERCENTAGE" | "FIXED")}
                  className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs"
                >
                  <option value="PERCENTAGE">Percentagem (%)</option>
                  <option value="FIXED">Valor Fixo em Kwanzas (Kz)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">
                  {newType === "PERCENTAGE" ? "Percentagem (%)" : "Valor em Kz *"}
                </label>
                <Input
                  type="number"
                  required
                  placeholder={newType === "PERCENTAGE" ? "15" : "5000"}
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button type="submit" size="sm" variant="default" className="text-xs font-bold">
                Gravar Cupão
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowCreateModal(false)}
                className="text-xs"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Tabela de Cupões */}
      <Card>
        <CardContent className="p-0 divide-y divide-gray-100">
          {coupons.map((coupon) => (
            <div key={coupon.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-extrabold text-base text-jango-green font-mono bg-jango-beige px-2 py-0.5 rounded border border-jango-gold/30">
                    {coupon.code}
                  </span>
                  <Badge variant={coupon.isActive ? "success" : "default"}>
                    {coupon.isActive ? "Ativo" : "Inativo"}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">
                  Desconto:{" "}
                  <strong>
                    {coupon.discountType === "PERCENTAGE"
                      ? `${coupon.discountValue}%`
                      : formatCurrency(coupon.discountValue)}
                  </strong>
                  {coupon.minOrderValue > 0 && (
                    <span> • Pedido mín: {formatCurrency(coupon.minOrderValue)}</span>
                  )}
                </p>
                <span className="text-[11px] text-gray-400">
                  Válido até: {coupon.validUntil}
                </span>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <span className="text-xs text-gray-500 block">Utilizações:</span>
                  <span className="font-bold text-sm text-jango-green">
                    {coupon.currentUses} / {coupon.maxUses}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
