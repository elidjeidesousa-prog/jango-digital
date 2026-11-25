"use client";

import React, { useState } from "react";
import { Layers, Eye, Sparkles } from "lucide-react";

interface ProductGalleryProps {
  coverImage: string;
  creativeGallery: string[];
  title: string;
}

export function ProductGallery({ coverImage, creativeGallery, title }: ProductGalleryProps) {
  const allImages = [coverImage, ...(creativeGallery || []).filter((img) => img !== coverImage)];
  const [selectedImage, setSelectedImage] = useState(allImages[0]);

  return (
    <div className="space-y-4">
      {/* Imagem Principal em Destaque */}
      <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-jango-gold/20 bg-gray-900 shadow-md flex items-center justify-center">
        <img
          src={selectedImage}
          alt={title}
          className="w-full h-full object-cover transition-all duration-300 hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-jango-green/90 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-sm border border-jango-gold/30 flex items-center gap-1.5 shadow">
          <Sparkles className="w-3.5 h-3.5 text-jango-gold" />
          <span>Visualização do Conteúdo</span>
        </div>
      </div>

      {/* Miniaturas da Galeria de Criativos */}
      {allImages.length > 1 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-600 font-semibold">
            <span className="flex items-center gap-1.5 text-jango-green">
              <Layers className="w-3.5 h-3.5 text-jango-gold" /> Criativos & Amostras ({allImages.length})
            </span>
            <span className="text-[11px] text-gray-400">Clique para ampliar</span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {allImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImage(img)}
                className={`relative w-24 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                  selectedImage === img
                    ? "border-jango-green ring-2 ring-jango-gold/50 shadow-md scale-105"
                    : "border-gray-200 opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`Amostra ${idx + 1}`} className="w-full h-full object-cover" />
                <span className="absolute bottom-1 right-1 bg-black/60 text-white text-[8px] font-bold px-1 rounded">
                  #{idx + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
