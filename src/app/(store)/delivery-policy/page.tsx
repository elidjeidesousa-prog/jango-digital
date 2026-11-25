import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, DownloadCloud } from "lucide-react";

export default function DeliveryPolicyPage() {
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
          Termos de Entrega Digital e Downloads
        </h1>
        <p className="text-xs text-gray-500">Jango Digital • Luanda, Angola</p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              1. Disponibilização Imediata pós-Confirmação
            </h2>
            <p>
              A entrega de todos os produtos do Jango Digital ocorre exclusivamente em formato eletrónico. Nenhum produto físico é enviado por correio ou transportadora. Assim que a transferência bancária ou pagamento Express for conciliado em conta, o produto é adicionado de forma imediata à <strong>Biblioteca Digital</strong> do cliente.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              2. Proteção de Links e Limites de Download
            </h2>
            <p>
              Para resguardar os direitos de autor e impedir a partilha indiscriminada de ficheiros, cada transferência de ficheiro gera um <strong>token temporário e seguro com validade de 30 minutos</strong> e permite até <strong>5 transferências</strong>. Caso necessite de descarregar novamente após o prazo, o cliente pode gerar um novo token acedendo diretamente à sua biblioteca.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-jango-green">
              3. Formatos Suportados
            </h2>
            <p>
              Os ficheiros são distribuídos em formatos padrão de mercado (PDF para livros e manuais, EPUB para leitores digitais e ZIP para pacotes de planilhas e templates). O cliente é responsável por dispor de software compatível para visualização no seu dispositivo.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
