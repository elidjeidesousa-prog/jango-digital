import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/catalog-data";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  Plus,
  Edit,
  DownloadCloud,
  GraduationCap,
  FileText,
  Search,
} from "lucide-react";

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      {/* Cabeçalho da Gestão de Catálogo */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Catálogo & Ficheiros Digitais
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Gestão de produtos, formatos de entrega, preços em Kwanzas e inventário digital.
          </p>
        </div>

        <Link href="/admin/products/new">
          <Button variant="secondary" className="font-bold text-xs flex items-center gap-1.5 shadow-sm">
            <Plus className="w-4 h-4" /> Novo Produto Digital
          </Button>
        </Link>
      </div>

      {/* Tabela de Produtos */}
      <Card>
        <CardHeader className="border-b border-gray-100 py-4 flex flex-row items-center justify-between">
          <CardTitle className="text-base text-jango-green">
            Produtos Registados ({PRODUCTS.length})
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Produto</th>
                  <th className="py-3 px-4">Tipo & Formato</th>
                  <th className="py-3 px-4">Categoria</th>
                  <th className="py-3 px-4">Preço (AOA)</th>
                  <th className="py-3 px-4">Ficheiro / Entrega</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {PRODUCTS.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-900">{product.title}</div>
                      <div className="text-[11px] text-gray-500 font-mono">slug: {product.slug}</div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                        {product.type === "COURSE" ? (
                          <GraduationCap className="w-3.5 h-3.5 text-jango-green" />
                        ) : (
                          <FileText className="w-3.5 h-3.5 text-jango-green" />
                        )}
                        {product.format}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <Badge variant="outline" className="text-[10px] bg-jango-beige/60 text-jango-green border-jango-gold/40">
                        {product.category}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap font-medium text-jango-green">
                      {formatCurrency(product.salePrice ?? product.regularPrice)}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                      <span className="flex items-center gap-1 text-[11px]">
                        <DownloadCloud className="w-3.5 h-3.5 text-gray-400" />
                        {product.fileSize}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Link href={`/catalog/${product.slug}`}>
                        <Button variant="ghost" size="sm" className="text-xs text-jango-green hover:underline">
                          Ver Loja
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
