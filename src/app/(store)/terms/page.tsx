import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function TermsPage() {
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
          Termos e Condições Gerais de Uso
        </h1>
        <p className="text-xs text-gray-500">
          Última atualização: 20 de Novembro de 2026 • Luanda, Angola
        </p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              1. Identificação e Objeto da Plataforma
            </h2>
            <p>
              O <strong>Jango Digital</strong> é um ecossistema de comércio digital concebido para a distribuição e comercialização de bens digitais intangíveis (livros em formato eletrónico, manuais didáticos, ferramentas em folhas de cálculo, modelos gráficos e formações didáticas estruturadas) no mercado da República de Angola.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              2. Moeda e Preçário
            </h2>
            <p>
              Todos os preços indicados no catálogo público da plataforma são expressos na moeda nacional de Angola — o <strong>Kwanza Angolano (AOA / Kz)</strong>. Todos os cálculos de subtotal, descontos de cupão promocional e total final a pagar são calculados exclusivamente no servidor da plataforma para salvaguardar a integridade comercial.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              3. Modalidades de Pagamento e Verificação
            </h2>
            <p>
              O utilizador pode liquidar as suas encomendas através de <strong>Transferência Bancária</strong> para contas bancárias nacionais da empresa ou através de <strong>Multicaixa Express (MCX)</strong>. A receção de comprovativo de transferência submetido pelo utilizador não consubstancia a liberação automática do produto; todos os comprovativos são sujeitos a reconciliação e verificação bancária independente pela equipa financeira em Luanda.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              4. Propriedade Intelectual e Licenciamento
            </h2>
            <p>
              Ao adquirir um produto digital ou matricular-se num curso no Jango Digital, o utilizador adquire uma licença pessoal, intransferível e não exclusiva para consumo próprio. É expressamente vedada a redistribuição, revenda, partilha pública de links de download ou reprodução comercial não autorizada dos ativos intelectuais.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              5. Foro Aplicável
            </h2>
            <p>
              Para a resolução de quaisquer litígios emergentes da interpretação ou aplicação dos presentes Termos, é competente a Comarca de Luanda, com expressa renúncia a qualquer outro foro.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
