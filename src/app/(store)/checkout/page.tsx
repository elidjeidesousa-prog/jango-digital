"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { ShieldCheck, ArrowLeft, Building2, Smartphone, CheckCircle2 } from "lucide-react";

export default function CheckoutPage() {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"BANK_TRANSFER" | "MULTICAIXA_EXPRESS">("BANK_TRANSFER");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<string | null>(null);

  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  const subtotal = 14500;
  const finalTotal = Math.max(0, subtotal - appliedDiscount);

  const handleApplyCoupon = () => {
    setCouponError(null);
    setCouponSuccess(null);
    const code = couponCode.trim().toUpperCase();

    if (!code) {
      setCouponError("Introduza um código de cupão.");
      return;
    }

    if (code === "BEMVINDO10") {
      const disc = (subtotal * 10) / 100;
      setAppliedDiscount(disc);
      setCouponSuccess(`Cupão BEMVINDO10 aplicado! Desconto de 10% (-${formatCurrency(disc)}).`);
    } else if (code === "JANGO5000") {
      const disc = Math.min(5000, subtotal);
      setAppliedDiscount(disc);
      setCouponSuccess(`Cupão JANGO5000 aplicado! Desconto de ${formatCurrency(disc)}.`);
    } else {
      setCouponError("Cupão inválido ou expirado.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) return;

    // Simulação do identificador formal da encomenda gerada (e.g. JD-2026-00001)
    setSubmittedOrder("JD-2026-00001");
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <Link
          href="/cart"
          className="text-xs font-semibold text-jango-green hover:text-jango-gold inline-flex items-center gap-1.5 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar ao Carrinho
        </Link>
        <h1 className="text-3xl font-heading font-extrabold text-jango-green">
          Finalizar Encomenda
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          Preencha os dados de contacto e selecione o método de pagamento para concluir a compra.
        </p>
      </div>

      {submittedOrder ? (
        <Card className="text-center p-8 sm:p-12 space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <Badge variant="success" className="text-xs">Encomenda Criada com Sucesso</Badge>
            <h2 className="text-2xl font-heading font-bold text-jango-green">
              Número do Pedido: {submittedOrder}
            </h2>
            <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
              Enviámos uma cópia com os dados da encomenda para <strong>{customerEmail}</strong>.
            </p>
          </div>

          {/* Instruções para Transferência Bancária */}
          <div className="p-6 rounded-lg bg-jango-beige/60 border border-border text-left max-w-md mx-auto space-y-3 text-xs">
            <h4 className="font-heading font-bold text-sm text-jango-green">
              Coordenadas para Pagamento em Angola
            </h4>
            <div className="space-y-1 text-gray-700">
              <p><strong>Beneficiário:</strong> Jango Digital (Definido pelo Proprietário)</p>
              <p><strong>Valor Exato:</strong> {formatCurrency(finalTotal)}</p>
              <p><strong>Referência Obrigatória:</strong> <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-gray-200">{submittedOrder}</span></p>
            </div>
            <p className="text-[11px] text-gray-500 pt-2 border-t border-gray-200">
              Após realizar a transferência ou Express, envie o comprovativo a partir da sua Área do Cliente.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/customer/orders">
              <Button variant="default" className="w-full sm:w-auto font-bold text-xs">
                Ver Encomenda & Enviar Comprovativo
              </Button>
            </Link>
            <Link href="/customer/library">
              <Button variant="outline" className="w-full sm:w-auto text-xs">
                Ir para a Minha Biblioteca
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Formulário de Identificação do Cliente */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="border-b border-gray-100 py-4">
                <CardTitle className="text-base">1. Dados para Faturação e Acesso</CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="name">
                    Nome Completo *
                  </label>
                  <Input
                    id="name"
                    required
                    placeholder="Manuel António da Silva"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="email">
                    Endereço de Email (onde receberá o acesso) *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="manuel.silva@exemplo.ao"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="phone">
                    Telefone de Contacto (Angola) *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+244 923 000 000"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Método de Pagamento */}
            <Card>
              <CardHeader className="border-b border-gray-100 py-4">
                <CardTitle className="text-base">2. Método de Pagamento em Angola</CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                <label
                  onClick={() => setPaymentMethod("BANK_TRANSFER")}
                  className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all ${
                    paymentMethod === "BANK_TRANSFER"
                      ? "border-jango-green bg-jango-green/5 ring-1 ring-jango-green"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Building2 className="w-5 h-5 text-jango-green shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-heading font-bold text-sm text-jango-green block">
                      Transferência Bancária (IBAN)
                    </span>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Efetue o pagamento diretamente para a conta da empresa e envie o comprovativo para conferência.
                    </p>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod("MULTICAIXA_EXPRESS")}
                  className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all ${
                    paymentMethod === "MULTICAIXA_EXPRESS"
                      ? "border-jango-green bg-jango-green/5 ring-1 ring-jango-green"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-jango-green shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-heading font-bold text-sm text-jango-green block">
                      Multicaixa Express (MCX)
                    </span>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Pagamento por referência Express através do seu telemóvel ou aplicativo bancário.
                    </p>
                  </div>
                </label>
              </CardContent>
            </Card>
          </div>

          {/* Sumário e Botão de Confirmação */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="border-b border-gray-100 py-4">
                <CardTitle className="text-base">Total da Encomenda</CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3 text-xs">
                {/* Campo de Cupão de Desconto */}
                <div className="pb-3 border-b border-gray-100 space-y-2">
                  <label className="text-[11px] font-bold text-gray-700 block">
                    Tem um Cupão de Desconto?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="CÓDIGO (ex: BEMVINDO10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="h-9 text-xs uppercase"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleApplyCoupon}
                      className="h-9 text-xs font-bold shrink-0"
                    >
                      Aplicar
                    </Button>
                  </div>
                  {couponError && (
                    <span className="text-[11px] text-red-600 block">{couponError}</span>
                  )}
                  {couponSuccess && (
                    <span className="text-[11px] text-emerald-700 font-semibold block">{couponSuccess}</span>
                  )}
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-jango-soft-black">{formatCurrency(subtotal)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Desconto ({couponCode}):</span>
                    <span>-{formatCurrency(appliedDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Taxas e Envio:</span>
                  <span className="font-semibold text-emerald-600">0,00 Kz (Entrega Digital)</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between text-sm font-bold text-jango-green">
                  <span>Total a Pagar:</span>
                  <span className="text-lg font-heading font-extrabold text-jango-green">
                    {formatCurrency(finalTotal)}
                  </span>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 rounded border-gray-300 text-jango-green focus:ring-jango-green"
                    />
                    <span>
                      Li e concordo com os{" "}
                      <Link href="/terms" className="underline text-jango-green font-semibold">
                        Termos e Condições
                      </Link>{" "}
                      e a{" "}
                      <Link href="/delivery-policy" className="underline text-jango-green font-semibold">
                        Política de Entrega Digital
                      </Link>.
                    </span>
                  </label>
                </div>
              </CardContent>

              <CardFooter className="p-5 pt-0">
                <Button
                  type="submit"
                  disabled={!acceptedTerms}
                  size="lg"
                  variant="secondary"
                  className="w-full font-bold text-xs"
                >
                  Confirmar Encomenda
                </Button>
              </CardFooter>
            </Card>

            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-700" />
              <span>Ambiente seguro. Transações auditadas e protegidas.</span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
