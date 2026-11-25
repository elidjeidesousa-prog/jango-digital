import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowLeft, Building2, Smartphone, ShieldCheck, AlertCircle } from "lucide-react";

export default function PaymentMethodsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
      <Link
        href="/"
        className="text-xs font-semibold text-jango-green hover:text-jango-gold inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Voltar à Página Inicial
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-heading font-extrabold text-jango-green">
          Métodos de Pagamento em Angola
        </h1>
        <p className="text-xs text-gray-500">
          Pagamentos seguros em Kwanzas (AOA / Kz) adaptados ao mercado nacional.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Opção 1: Transferência Bancária */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-base text-jango-green">
                Transferência Bancária (IBAN)
              </h2>
              <span className="text-xs text-gray-500">Bancos Comerciais Nacionais</span>
            </div>
          </div>

          <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
            <p>
              Ao concluir a sua encomenda, ser-lhe-ão apresentadas as coordenadas bancárias oficiais (IBAN) da empresa e a <strong>referência única</strong> do seu pedido.
            </p>
            <div className="p-3 bg-jango-beige/60 rounded border border-border space-y-1">
              <strong className="text-jango-green block font-bold">Passo Importante:</strong>
              <span>
                Coloque o número da encomenda como descritivo da transferência e anexe o comprovativo na sua Área de Cliente para que a nossa equipa possa conciliar a operação.
              </span>
            </div>
          </div>
        </Card>

        {/* Opção 2: Multicaixa Express */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-base text-jango-green">
                Multicaixa Express (MCX)
              </h2>
              <span className="text-xs text-gray-500">Pagamento Móvel / Referência</span>
            </div>
          </div>

          <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
            <p>
              Permite o pagamento direto a partir do seu telemóvel ou terminal Multicaixa utilizando o número de referência gerado no checkout.
            </p>
            <div className="p-3 bg-jango-beige/60 rounded border border-border space-y-1">
              <strong className="text-jango-green block font-bold">Confirmação:</strong>
              <span>
                A plataforma está desenhada com adaptadores de integração preparados para homologação direta com provedores bancários autorizados pelo BNA.
              </span>
            </div>
          </div>
        </Card>
      </div>

      <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Aviso de Transparência Financeira:</strong> O Jango Digital não inventa saldos bancários ou integrações automáticas sem credenciais homologadas e contrato oficial com gateway. O primeiro lançamento opera com reconciliação humana rigorosa para total proteção de compradores e vendedores.
        </p>
      </div>
    </div>
  );
}
