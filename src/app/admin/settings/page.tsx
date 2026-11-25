"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Settings, Building2, CreditCard, Clock, Globe2, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [storeName, setStoreName] = useState("Jango Digital");
  const [legalEntity, setLegalEntity] = useState("Jango Digital Comércio Eletrónico Lda");
  const [nif, setNif] = useState("5001234567");
  const [bfaIban, setBfaIban] = useState("AO06.0006.0000.1234.5678.9012.3");
  const [baiIban, setBaiIban] = useState("AO06.0040.0000.9876.5432.1098.7");
  const [bicIban, setBicIban] = useState("AO06.0051.0000.4567.8901.2345.6");
  const [mcxEntity, setMcxEntity] = useState("00142");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-heading font-extrabold text-jango-green">
          Configurações da Loja
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          Parâmetros operacionais da plataforma, contas bancárias receptoras e definições fiscais.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {saved && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-md flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Configurações guardadas com sucesso.</span>
          </div>
        )}

        {/* Identificação Geral */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-jango-green flex items-center gap-2">
              <Building2 className="w-5 h-5 text-jango-gold" /> Identificação da Empresa & Moeda
            </CardTitle>
            <CardDescription>
              Dados exibidos nos cabeçalhos, rodapés e comprovativos oficiais de compra.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="storeName">
                  Nome da Plataforma
                </label>
                <Input
                  id="storeName"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="legalEntity">
                  Razão Social / Entidade Jurídica
                </label>
                <Input
                  id="legalEntity"
                  value={legalEntity}
                  onChange={(e) => setLegalEntity(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="nif">
                  NIF da Empresa
                </label>
                <Input
                  id="nif"
                  value={nif}
                  onChange={(e) => setNif(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">
                  Moeda Oficial do Sistema
                </label>
                <Input
                  disabled
                  value="AOA (Kwanza Angolano - Kz)"
                  className="bg-gray-50 text-gray-600 font-semibold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">
                  Fuso Horário
                </label>
                <Input
                  disabled
                  value="Africa/Luanda (WAT / UTC+1)"
                  className="bg-gray-50 text-gray-600"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contas Bancárias para Transferência */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-jango-green flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-jango-gold" /> Contas Bancárias Oficiais (IBAN)
            </CardTitle>
            <CardDescription>
              Coordenadas bancárias apresentadas aos clientes na página de checkout e faturação.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700" htmlFor="bfa">
                IBAN Banco BFA (Banco de Fomento Angola)
              </label>
              <Input
                id="bfa"
                value={bfaIban}
                onChange={(e) => setBfaIban(e.target.value)}
                className="font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700" htmlFor="bai">
                IBAN Banco BAI (Banco Angolano de Investimentos)
              </label>
              <Input
                id="bai"
                value={baiIban}
                onChange={(e) => setBaiIban(e.target.value)}
                className="font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700" htmlFor="bic">
                IBAN Banco BIC Angola
              </label>
              <Input
                id="bic"
                value={bicIban}
                onChange={(e) => setBicIban(e.target.value)}
                className="font-mono text-xs"
              />
            </div>

            <div className="pt-2">
              <div className="space-y-1.5 max-w-xs">
                <label className="text-xs font-semibold text-gray-700" htmlFor="mcx">
                  Entidade Multicaixa Express (MCX)
                </label>
                <Input
                  id="mcx"
                  value={mcxEntity}
                  onChange={(e) => setMcxEntity(e.target.value)}
                  className="font-mono text-xs"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t border-gray-100 flex justify-end">
            <Button type="submit" variant="secondary" className="font-bold text-xs">
              Guardar Configurações
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
