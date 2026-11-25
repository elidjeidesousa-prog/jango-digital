"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/lib/catalog-data";
import { ArrowLeft, Upload, CheckCircle2, Package } from "lucide-react";

export default function NewProductAdminPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [categorySlug, setCategorySlug] = useState(CATEGORIES[0].slug);
  const [type, setType] = useState<"DIGITAL_FILE" | "COURSE">("DIGITAL_FILE");
  const [format, setFormat] = useState("PDF");
  const [regularPrice, setRegularPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [author, setAuthor] = useState("");
  const [saved, setSaved] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    // Gerar slug automaticamente a partir do título
    setSlug(
      val
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "")
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push("/admin/products");
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="text-gray-500 hover:text-jango-green">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Criar Novo Produto Digital
          </h1>
          <p className="text-xs text-gray-600 mt-0.5">
            Adicione um eBook, pacote de planilhas ou curso à loja Jango Digital.
          </p>
        </div>
      </div>

      <Card>
        {saved ? (
          <CardContent className="p-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-heading font-bold text-jango-green">
              Produto Criado com Sucesso!
            </h2>
            <p className="text-xs text-gray-600">
              A redirecionar para a lista de produtos...
            </p>
          </CardContent>
        ) : (
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle className="text-lg text-jango-green">Informações Básicas</CardTitle>
              <CardDescription>
                Defina o título, categorização e formato de entrega digital.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="title">
                    Título do Produto *
                  </label>
                  <Input
                    id="title"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Ex.: Guia Prático de Contabilidade Angolana"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="slug">
                    Identificador URL (Slug) *
                  </label>
                  <Input
                    id="slug"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="guia-pratico-contabilidade-angolana"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="category">
                    Categoria *
                  </label>
                  <select
                    id="category"
                    value={categorySlug}
                    onChange={(e) => setCategorySlug(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-xs"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="type">
                    Tipo de Produto *
                  </label>
                  <select
                    id="type"
                    value={type}
                    onChange={(e) => setType(e.target.value as "DIGITAL_FILE" | "COURSE")}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-xs"
                  >
                    <option value="DIGITAL_FILE">Ficheiro Digital (Download)</option>
                    <option value="COURSE">Curso (Área de Membros / Aulas)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="format">
                    Formato de Entrega *
                  </label>
                  <Input
                    id="format"
                    required
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    placeholder="Ex.: PDF, ZIP, Vídeo MP4"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="regularPrice">
                    Preço Normal (AOA / Kz) *
                  </label>
                  <Input
                    id="regularPrice"
                    type="number"
                    required
                    value={regularPrice}
                    onChange={(e) => setRegularPrice(e.target.value)}
                    placeholder="15000"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="salePrice">
                    Preço Promocional (Opcional)
                  </label>
                  <Input
                    id="salePrice"
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    placeholder="12000"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="author">
                    Autor / Criador
                  </label>
                  <Input
                    id="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ex.: Dr. António Silva"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="shortDesc">
                  Resumo Curto (Exibido nas listagens)
                </label>
                <textarea
                  id="shortDesc"
                  rows={2}
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  placeholder="Síntese com até 150 caracteres..."
                  className="w-full rounded-md border border-input bg-background p-2 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="fullDesc">
                  Descrição Completa e Conteúdo Didático
                </label>
                <textarea
                  id="fullDesc"
                  rows={4}
                  value={fullDesc}
                  onChange={(e) => setFullDesc(e.target.value)}
                  placeholder="Detalhes completos sobre o que o aluno ou comprador terá acesso..."
                  className="w-full rounded-md border border-input bg-background p-2 text-xs"
                />
              </div>
            </CardContent>

            <CardFooter className="border-t border-gray-100 flex justify-end gap-3">
              <Link href="/admin/products">
                <Button variant="outline" type="button" className="text-xs">
                  Cancelar
                </Button>
              </Link>
              <Button type="submit" variant="secondary" className="font-bold text-xs">
                Guardar e Publicar Produto
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
}
