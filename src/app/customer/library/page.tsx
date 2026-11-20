import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Download, FileText, ArrowRight, ShieldCheck } from "lucide-react";

export default function CustomerLibraryPage() {
  // Lista de itens da biblioteca (inicialmente vazia até haver compras confirmadas)
  const libraryItems: Array<{
    id: string;
    productTitle: string;
    format: string;
    size: string;
    grantedAt: string;
    version: string;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Biblioteca Digital
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Transfira os seus livros, manuais, modelos e recursos digitais com links seguros.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          Acesso Vitalício Garantido
        </div>
      </div>

      {libraryItems.length === 0 ? (
        <Card className="text-center py-16 px-4">
          <CardContent className="space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-jango-beige flex items-center justify-center mx-auto text-jango-green">
              <BookOpen className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-heading font-bold text-jango-green">
              A sua biblioteca digital ainda está vazia
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              Os seus livros digitais, materiais e ficheiros transferíveis adquiridos aparecerão aqui automaticamente após a confirmação do pagamento.
            </p>
            <div className="pt-2">
              <Link href="/catalog">
                <Button variant="secondary" className="font-bold text-xs flex items-center gap-2 mx-auto">
                  Explorar Livros e Recursos <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {libraryItems.map((item) => (
            <Card key={item.id} className="p-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{item.format}</Badge>
                  <span className="text-[11px] text-gray-500">v{item.version} • {item.size}</span>
                </div>
                <h3 className="font-heading font-bold text-base text-jango-green">
                  {item.productTitle}
                </h3>
                <p className="text-xs text-gray-500">Adquirido a {item.grantedAt}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                <Button size="sm" variant="default" className="text-xs flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5" /> Descarregar Ficheiro
                </Button>
                <button className="text-xs text-jango-gold hover:underline font-semibold flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> Instruções
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
