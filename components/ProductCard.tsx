"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Produto } from "../data/products";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  produto: Produto;
}
export const ProductCard: React.FC<ProductCardProps> = ({ produto }) => {
  const { adicionar } = useCart();
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-cafe-100 dark:border-cafe-800 bg-white/80 dark:bg-neutral-900/70 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={produto.imagem}
          alt={produto.alt || produto.nome}
          fill
          sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          priority={produto.destaque}
        />
        {produto.destaque && (
          <span className="absolute left-2 top-2 rounded bg-cafe-600 px-2 py-0.5 text-[10px] font-medium text-white shadow">
            Destaque
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-medium leading-tight text-sm">
          <Link
            href={`/produtos/${produto.slug}`}
            className="hover:underline text-balance"
          >
            {produto.nome}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {produto.descricao}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-semibold">
            R$ {produto.preco.toFixed(2)}
          </span>
          <button
            onClick={() => adicionar(produto, 1)}
            className="rounded-md border border-cafe-300 dark:border-cafe-700 px-3 py-1 text-[11px] font-medium hover:bg-cafe-100 dark:hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-cafe-400/50"
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};
