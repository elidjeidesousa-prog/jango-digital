import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPage() {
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
          Política de Privacidade e Proteção de Dados
        </h1>
        <p className="text-xs text-gray-500">
          Última revisão: 20 de Novembro de 2026 • Luanda, Angola
        </p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              1. Princípio da Minimização de Dados
            </h2>
            <p>
              O Jango Digital recolhe estritamente os dados necessários para a identificação do titular da conta e entrega digital dos bens adquiridos: Nome Completo, Endereço de Email (para emissão e receção do acesso digital) e Número de Telefone (opcional, para contacto operacional no mercado nacional).
            </p>
            <p>
              Em conformidade com a arquitetura definida para a primeira versão da plataforma, <strong>não é exigido nem recolhido o Número de Identificação Fiscal (NIF)</strong> no formulário público de checkout.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              2. Armazenamento e Segurança
            </h2>
            <p>
              Todas as palavras-passe são criptografadas com funções hash unidirecionais robustas (`bcryptjs`). As sessões autenticadas utilizam cookies HTTP com sinalizadores de segurança `HttpOnly` e `SameSite=Lax`. Nenhum dado sensível de login ou senhas é registado em ficheiros de log.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              3. Direitos do Titular dos Dados
            </h2>
            <p>
              O cliente tem o direito de aceder aos seus dados na secção "Minha Conta", corrigir informações desatualizadas ou solicitar o encerramento da sua conta mediante pedido formal ao nosso Suporte ao Cliente, ressalvada a obrigação de retenção de dados financeiros para cumprimento de obrigações legais e auditoria contábil.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
