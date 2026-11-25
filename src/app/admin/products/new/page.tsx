"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, registerMemoryProduct } from "@/lib/catalog-data";
import {
  ArrowLeft,
  Image as ImageIcon,
  Plus,
  Trash2,
  CheckCircle2,
  Eye,
  Sparkles,
  Layers,
} from "lucide-react";

const COVER_PRESETS = [
  {
    name: "Livro / eBook 3D",
    url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Curso Online / Vídeos",
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Planilhas & Finanças",
    url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Marketing & Redes",
    url: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Jurídico & Contratos",
    url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
  },
];

export default function NewProductAdminPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [categorySlug, setCategorySlug] = useState(CATEGORIES[0].slug);
  const [type, setType] = useState<"DIGITAL_FILE" | "COURSE">("DIGITAL_FILE");
  const [format, setFormat] = useState("PDF + Ficheiros");
  const [regularPrice, setRegularPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [author, setAuthor] = useState("");
  const [fileSize, setFileSize] = useState("15 MB (Download Seguro)");
  const [specs, setSpecs] = useState("Material Completo • Edição 2026");

  // Capa Principal
  const [coverImage, setCoverImage] = useState(COVER_PRESETS[0].url);

  // Galeria de Criativos para Visualização do Cliente
  const [creatives, setCreatives] = useState<string[]>([
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
  ]);
  const [newCreativeUrl, setNewCreativeUrl] = useState("");

  const [saved, setSaved] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    setSlug(
      val
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "")
    );
  };

  const addCreative = () => {
    if (!newCreativeUrl.trim()) return;
    setCreatives((prev) => [...prev, newCreativeUrl.trim()]);
    setNewCreativeUrl("");
  };

  const removeCreative = (index: number) => {
    setCreatives((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedCat = CATEGORIES.find((c) => c.slug === categorySlug);

    const newProduct = {
      id: `prod-${Date.now()}`,
      title,
      slug: slug || `produto-${Date.now()}`,
      category: selectedCat ? selectedCat.title : "Diversos",
      categorySlug,
      type,
      format,
      regularPrice: parseFloat(regularPrice) || 10000,
      salePrice: salePrice ? parseFloat(salePrice) : null,
      shortDesc,
      fullDesc,
      author: author || "Equipa Jango Digital",
      specs,
      fileSize,
      coverImage: coverImage || COVER_PRESETS[0].url,
      creativeGallery: creatives.length > 0 ? creatives : [coverImage],
      highlights: [
        "Acesso imediato e protegido na biblioteca Jango",
        "Compatível com telemóvel, tablet e computador",
        "Suporte técnico em Luanda",
      ],
    };

    registerMemoryProduct(newProduct);
    setSaved(true);

    setTimeout(() => {
      router.push("/admin/products");
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="text-gray-500 hover:text-jango-green">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Criar Novo Produto Digital
          </h1>
          <p className="text-xs text-gray-600 mt-0.5">
            Cadastre eBooks, cursos ou templates com capas profissionais e galeria de criativos para o cliente.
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
              Produto e Criativos Publicados com Sucesso!
            </h2>
            <p className="text-xs text-gray-600">
              A redirecionar para a listagem do catálogo...
            </p>
          </CardContent>
        ) : (
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle className="text-lg text-jango-green">Informações do Produto</CardTitle>
              <CardDescription>
                Preencha os dados comerciais, capas e elementos gráficos de apoio.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Informações Básicas */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  1. Dados Principais
                </h3>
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
                      placeholder="Ex.: Masterclass de Vendas Rápidas em Angola"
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
                      placeholder="masterclass-vendas-rapidas-angola"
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
                      <option value="COURSE">Curso (Área de Membros / Vídeos)</option>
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

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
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

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700" htmlFor="specs">
                      Duração / Páginas
                    </label>
                    <Input
                      id="specs"
                      value={specs}
                      onChange={(e) => setSpecs(e.target.value)}
                      placeholder="Ex.: 180 páginas • Edição 2026"
                    />
                  </div>
                </div>
              </div>

              {/* CAPA PRINCIPAL DO PRODUTO */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-jango-green flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-jango-gold" /> 2. Capa Principal do Produto (Visível no Catálogo)
                  </h3>
                  <span className="text-[11px] text-gray-500">Exibida em destaque no topo da página</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                  <div className="md:col-span-2 space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700" htmlFor="cover">
                        URL da Imagem da Capa *
                      </label>
                      <Input
                        id="cover"
                        required
                        value={coverImage}
                        onChange={(e) => setCoverImage(e.target.value)}
                        placeholder="https://exemplo.ao/imagens/capa.jpg"
                      />
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs text-gray-500 block">Ou selecione uma capa padrão estilizada:</span>
                      <div className="flex flex-wrap gap-2">
                        {COVER_PRESETS.map((preset) => (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => setCoverImage(preset.url)}
                            className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-colors ${
                              coverImage === preset.url
                                ? "bg-jango-green text-white border-jango-green"
                                : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                            }`}
                          >
                            {preset.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pré-visualização da Capa */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-gray-700 block">Pré-visualização da Capa</span>
                    <div className="w-full h-40 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 relative flex items-center justify-center">
                      {coverImage ? (
                        <img
                          src={coverImage}
                          alt="Prévia da Capa"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-xs text-gray-400 flex flex-col items-center gap-1">
                          <ImageIcon className="w-6 h-6" />
                          <span>Sem imagem</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* CRIATIVOS E GALERIA PARA O CLIENTE */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-jango-green flex items-center gap-2">
                      <Layers className="w-4 h-4 text-jango-gold" /> 3. Criativos & Galeria de Amostras para o Cliente
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Adicione banners promocionais, imagens do índice ou prints dos ficheiros para o cliente ver antes de comprar.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      value={newCreativeUrl}
                      onChange={(e) => setNewCreativeUrl(e.target.value)}
                      placeholder="Cole aqui o URL de um criativo, banner ou mockup adicional..."
                      className="text-xs"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addCreative}
                      className="text-xs flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Criativo
                    </Button>
                  </div>

                  {/* Galeria de Criativos Adicionados */}
                  {creatives.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {creatives.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="relative rounded-lg overflow-hidden border border-gray-200 group bg-gray-50 h-28"
                        >
                          <img
                            src={imgUrl}
                            alt={`Criativo ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => removeCreative(idx)}
                              className="p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700"
                              title="Remover Criativo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/70 text-white text-[9px] font-bold rounded">
                            #{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Descrições */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  4. Conteúdo Textual
                </h3>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="shortDesc">
                    Resumo Curto (Exibido nas listagens do catálogo)
                  </label>
                  <textarea
                    id="shortDesc"
                    rows={2}
                    value={shortDesc}
                    onChange={(e) => setShortDesc(e.target.value)}
                    placeholder="Síntese explicativa do produto..."
                    className="w-full rounded-md border border-input bg-background p-2.5 text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="fullDesc">
                    Descrição Detalhada e Estrutura do Conteúdo
                  </label>
                  <textarea
                    id="fullDesc"
                    rows={4}
                    value={fullDesc}
                    onChange={(e) => setFullDesc(e.target.value)}
                    placeholder="Descreva detalhadamente o conteúdo, módulos, exercícios e benefícios práticos..."
                    className="w-full rounded-md border border-input bg-background p-2.5 text-xs"
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="border-t border-gray-100 flex justify-end gap-3 pt-6">
              <Link href="/admin/products">
                <Button variant="outline" type="button" className="text-xs">
                  Cancelar
                </Button>
              </Link>
              <Button type="submit" variant="secondary" className="font-bold text-xs flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Guardar e Publicar Produto
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
}
