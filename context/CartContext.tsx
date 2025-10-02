"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import type { Produto } from "../data/products";

export interface CartItem {
  produto: Produto;
  quantidade: number;
}
interface CartContextValue {
  itens: CartItem[];
  total: number;
  adicionar: (produto: Produto, qtd?: number) => void;
  remover: (id: string) => void;
  atualizarQuantidade: (id: string, qtd: number) => void;
  limpar: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined
);
const STORAGE_KEY = "cafeteria-online-cart";

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [itens, setItens] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItens(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
    } catch {}
  }, [itens]);

  const adicionar = (produto: Produto, qtd: number = 1) => {
    setItens((prev: CartItem[]) => {
      const existe = prev.find((i: CartItem) => i.produto.id === produto.id);
      if (existe) {
        return prev.map((i: CartItem) =>
          i.produto.id === produto.id
            ? { ...i, quantidade: i.quantidade + qtd }
            : i
        );
      }
      return [...prev, { produto, quantidade: qtd }];
    });
  };
  const remover = (id: string) =>
    setItens((prev: CartItem[]) =>
      prev.filter((i: CartItem) => i.produto.id !== id)
    );
  const atualizarQuantidade = (id: string, qtd: number) =>
    setItens((prev: CartItem[]) =>
      prev.map((i: CartItem) =>
        i.produto.id === id ? { ...i, quantidade: qtd } : i
      )
    );
  const limpar = () => setItens([]);
  const total = itens.reduce(
    (acc: number, i: CartItem) => acc + i.produto.preco * i.quantidade,
    0
  );

  return (
    <CartContext.Provider
      value={{ itens, total, adicionar, remover, atualizarQuantidade, limpar }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
