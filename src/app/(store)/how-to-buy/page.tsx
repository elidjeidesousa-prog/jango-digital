import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingBag, CreditCard, DownloadCloud, ArrowRight } from "lucide-react";

export default function HowToBuyPage() {
  const steps = [
    {
      num: "01",
      title: "Explorar e Selecionar Produtos",
      desc: "Navegue pelas categorias do catálogo (livros, formações didáticas ou modelos). Pode adicionar múltiplos produtos ao seu carrinho sem necessidade de conta prévia.",
      icon: ShoppingBag,
    },
    {
      num: "02",
      title: "Identificação e Escolha de Pagamento",
      desc: "No checkout, introduza apenas o seu nome, email e contacto. Escolha entre Transferência Bancária ou Multicaixa Express e confirme a sua encomenda com referência única.",
      icon: CreditCard,
    },
    {
      num: "03",
      title: "Pagamento e Acesso Imediato",
      desc: "Efetue o pagamento e anexe o comprovativo. Logo após a validação administrativa independente em Luanda, os seus downloads e cursos ficam disponíveis na sua Biblioteca Digital.",
      icon: DownloadCloud,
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
          Como Comprar no Jango Digital
        </h1>
        <p className="text-xs text-gray-500">
          Processo simples, transparente e seguro em apenas 3 passos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((st, idx) => {
          const Icon = st.icon;
          return (
            <Card key={idx} className="p-6 relative flex flex-col justify-between space-y-4 border-t-4 border-t-jango-gold">
              <div className="space-y-3">
                <span className="text-3xl font-heading font-extrabold text-jango-green/20">
                  {st.num}
                </span>
                <div className="p-3 w-12 h-12 rounded-lg bg-jango-green text-jango-gold flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-base text-jango-green">
                  {st.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="p-6 rounded-xl bg-jango-green text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-lg">Pronto para começar?</h3>
          <p className="text-xs text-jango-beige/80 mt-1">
            Conheça o catálogo de livros, cursos e ferramentas disponíveis em Kwanzas.
          </p>
        </div>
        <Link href="/catalog">
          <Button variant="secondary" className="font-bold text-xs flex items-center gap-1.5">
            Explorar Catálogo <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
