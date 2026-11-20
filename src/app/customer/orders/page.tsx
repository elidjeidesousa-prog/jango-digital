import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, ArrowRight, UploadCloud, AlertCircle } from "lucide-react";

export default function CustomerOrdersPage() {
  const orders: Array<{
    id: string;
    orderNumber: string;
    createdAt: string;
    totalAmount: string;
    status: string;
    paymentStatus: string;
    itemsCount: number;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Minhas Encomendas
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Consulte o estado dos seus pedidos, pagamentos e envie comprovativos de transferência.
          </p>
        </div>

        <Link href="/catalog">
          <Button variant="outline" size="sm" className="text-xs">
            Comprar Mais
          </Button>
        </Link>
      </div>

      {orders.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-jango-beige flex items-center justify-center mx-auto text-jango-green">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-heading font-bold text-jango-green">
              Ainda não realizou nenhuma encomenda
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              Explore o nosso catálogo de livros digitais e cursos práticos em Kwanzas e conclua o seu primeiro pedido.
            </p>
            <div className="pt-2">
              <Link href="/catalog">
                <Button variant="secondary" className="font-bold text-xs flex items-center gap-2 mx-auto">
                  Ir para a Loja <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
                <div>
                  <span className="text-xs font-semibold text-gray-500">Encomenda</span>
                  <h3 className="font-heading font-bold text-base text-jango-green">{order.orderNumber}</h3>
                  <span className="text-xs text-gray-400">{order.createdAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={order.status === "COMPLETED" ? "success" : "default"}>
                    {order.status}
                  </Badge>
                  <Badge variant={order.paymentStatus === "PAID" ? "success" : "warning"}>
                    {order.paymentStatus}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-gray-500">Valor Total: </span>
                  <span className="text-base font-heading font-bold text-jango-green">{order.totalAmount}</span>
                  <span className="text-xs text-gray-400 block">{order.itemsCount} itens na encomenda</span>
                </div>

                <div className="flex items-center gap-2">
                  {order.paymentStatus === "PENDING" && (
                    <Button size="sm" variant="secondary" className="text-xs flex items-center gap-1.5 font-bold">
                      <UploadCloud className="w-3.5 h-3.5" /> Enviar Comprovativo
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className="text-xs">
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Alerta de Transparência de Pagamento */}
      <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
        <div className="space-y-1">
          <strong className="font-bold block text-amber-900">Nota Importante sobre Comprovativos de Transferência</strong>
          <p className="text-amber-800 leading-relaxed">
            O envio do comprovativo de pagamento não libera os ficheiros de forma automática. A confirmação é realizada independentemente pela nossa equipa de reconciliação em Luanda para garantir total integridade e segurança.
          </p>
        </div>
      </div>
    </div>
  );
}
