import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, GraduationCap, ShoppingBag, ArrowRight, DownloadCloud, Clock } from "lucide-react";

export default function CustomerDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Mensagem de Boas-vindas */}
      <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Minha Conta
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Consulte a sua biblioteca digital, cursos e acompanhe as suas encomendas.
          </p>
        </div>

        <Link href="/catalog">
          <Button variant="secondary" size="sm" className="font-bold flex items-center gap-1.5">
            Explorar Mais Produtos <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Cartões de Indicadores Rápidos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold">Biblioteca Digital</p>
              <h3 className="text-xl font-heading font-bold text-jango-green">0 Produtos</h3>
              <Link href="/customer/library" className="text-[11px] text-jango-gold hover:underline font-bold mt-0.5 inline-block">
                Ver Ficheiros &rarr;
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold">Cursos Matriculados</p>
              <h3 className="text-xl font-heading font-bold text-jango-green">0 Cursos</h3>
              <Link href="/customer/courses" className="text-[11px] text-jango-gold hover:underline font-bold mt-0.5 inline-block">
                Continuar Aulas &rarr;
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold">Total de Encomendas</p>
              <h3 className="text-xl font-heading font-bold text-jango-green">0 Pedidos</h3>
              <Link href="/customer/orders" className="text-[11px] text-jango-gold hover:underline font-bold mt-0.5 inline-block">
                Histórico &rarr;
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secção de Instruções e Estado */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Como Aceder aos Seus Produtos Digitais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-xs text-gray-600 leading-relaxed">
          <div className="flex items-start gap-3 p-3 rounded-md bg-jango-beige/60 border border-border">
            <DownloadCloud className="w-5 h-5 text-jango-green shrink-0 mt-0.5" />
            <div>
              <strong className="text-jango-green block font-bold mb-0.5">Transferência Segura e Imediata</strong>
              Assim que o seu pagamento por transferência ou Multicaixa Express for verificado e confirmado pela nossa equipa, os links de download são disponibilizados automaticamente na sua <Link href="/customer/library" className="underline text-jango-green font-bold">Biblioteca Digital</Link>.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-md bg-jango-beige/60 border border-border">
            <Clock className="w-5 h-5 text-jango-green shrink-0 mt-0.5" />
            <div>
              <strong className="text-jango-green block font-bold mb-0.5">Tempo de Verificação de Transferência Bancária</strong>
              As transferências bancárias são reconciliadas em horário comercial de Luanda (WAT). Pode submeter o seu comprovativo diretamente na página da encomenda para acelerar a conferência.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
