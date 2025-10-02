"use client";

import React, { useState } from "react";
import { getProdutoPorSlug } from "../../../data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";

interface Params {
  slug: string;
}

export default function ProdutoPage({ params }: { params: Params }) {
  const produto = getProdutoPorSlug(params.slug);
  if (!produto) return notFound();

  const { adicionar } = useContext(CartContext) || {};
  const [selectedSize, setSelectedSize] = useState("Médio");

  const coffeeSizes = ["Pequeno", "Médio", "Grande"];
  const rating = 4.9;

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      {/* Header com imagem */}
      <div className="relative h-80 md:h-96">
        <Image
          src={produto.imagem}
          alt={produto.alt || produto.nome}
          fill
          className="object-cover"
          sizes="100vw"
        />

        {/* Botão de voltar sobreposto */}
        <Link
          href="/"
          className="absolute top-4 left-4 w-10 h-10 bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white dark:hover:bg-neutral-800 transition-colors"
        >
          <ChevronLeft
            size={20}
            className="text-neutral-700 dark:text-neutral-300"
          />
        </Link>
      </div>

      {/* Conteúdo principal */}
      <div className="bg-white dark:bg-neutral-900 rounded-t-3xl -mt-6 relative z-10 px-6 pt-8 pb-6">
        <div className="max-w-md mx-auto">
          {/* Título e rating */}
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
              {produto.nome}
            </h1>
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                {rating}
              </span>
            </div>
          </div>

          {/* Tamanhos do café (apenas para cafés) */}
          {produto.categoria === "cafes" && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-white mb-3">
                Coffee Size
              </h3>
              <div className="flex gap-3">
                {coffeeSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-2 py-2 rounded-full text-xs font-medium transition-colors ${
                      selectedSize === size
                        ? "bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border-2 border-amber-300 dark:border-amber-600"
                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-2 border-transparent hover:bg-neutral-200 dark:hover:bg-neutral-700"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sobre */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-neutral-900 dark:text-white mb-3">
              About
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {produto.descricao}
            </p>
          </div>

          {/* Tags como "Add Topping" se existirem */}
          {produto.tags && produto.tags.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-white mb-3">
                Adicionar Topping(R$)
              </h3>
              <div className="space-y-3">
                {produto.tags.slice(0, 4).map((tag, index) => (
                  <div key={tag} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">
                      {tag}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-neutral-900 dark:text-white">
                        R$ {(Math.random() * 2 + 1).toFixed(1)}
                      </span>
                      <div className="flex gap-1">
                        {[1, 2, 3].map((circle) => (
                          <div
                            key={circle}
                            className={`w-4 h-4 rounded-full ${
                              circle <= index + 1
                                ? "bg-amber-400"
                                : "bg-neutral-200 dark:bg-neutral-700"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Botão Adicionar ao Carrinho */}
          <button
            onClick={() => adicionar?.(produto)}
            className="w-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold py-4 px-6 rounded-2xl hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors flex items-center justify-between"
          >
            <span>Adicionar ao Carrinho</span>
            <span className="font-bold">R$ {produto.preco.toFixed(1)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
