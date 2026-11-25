import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowLeft, HelpCircle } from "lucide-react";

export default function FAQPage() {
  const faqs = [
    {
      q: "Em que moeda são efetuadas as compras no Jango Digital?",
      a: "Todas as compras são processadas exclusivamente na moeda oficial de Angola: o Kwanza (AOA / Kz). Todos os preços apresentados no catálogo são finais e sem cobrança oculta de taxas de câmbio.",
    },
    {
      q: "Quais são os métodos de pagamento aceites?",
      a: "Aceitamos Transferência Bancária direta para contas de bancos nacionais em Angola (BFA, BAI, etc.) e Multicaixa Express (MCX).",
    },
    {
      q: "Enviei o meu comprovativo de transferência. Porque é que o produto ainda não está disponível?",
      a: "Para garantir segurança e proteção contra fraudes, todos os comprovativos passam por conferência bancária independente pela nossa equipa de Luanda. Assim que o valor for conciliado no extrato, o acesso é liberado de imediato na sua Biblioteca Digital.",
    },
    {
      q: "Posso comprar mais de um produto ao mesmo tempo?",
      a: "Sim. O Jango Digital possui carrinho multiproduto completo. Pode reunir eBooks, ferramentas e inscrições em cursos num único pedido e efetuar uma única transferência.",
    },
    {
      q: "Como acedo às aulas de um curso adquirido?",
      a: "Basta aceder a 'Minha Conta' -> 'Meus Cursos'. Encontrará o player interativo de aulas com acompanhamento de progresso, anotações e materiais de estudo.",
    },
    {
      q: "Preciso de NIF para comprar na loja?",
      a: "Na primeira versão da plataforma, o campo de NIF não é exigido no formulário de checkout para simplificar a experiência de compra móvel do cliente.",
    },
  ];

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
          Perguntas Frequentes (FAQ)
        </h1>
        <p className="text-xs text-gray-500">Esclareça dúvidas comuns sobre encomendas, entregas e cursos.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((f, idx) => (
          <Card key={idx}>
            <CardHeader className="py-4">
              <CardTitle className="text-sm sm:text-base font-heading font-bold text-jango-green flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-jango-gold shrink-0 mt-0.5" />
                <span>{f.q}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs sm:text-sm text-gray-600 leading-relaxed pl-10">
              {f.a}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
