"use client";
import React, { useState, useMemo } from "react";
import { produtos } from "../data/products";
import { CategoryTabs } from "../components/CategoryTabs";
import { ProductCard } from "../components/ProductCard";

export const ProductsInteractive: React.FC = () => {
  const [categoria, setCategoria] = useState<string>("todos");
  const counts = useMemo(() => {
    return produtos.reduce<Record<string, number>>((acc, p) => {
      acc["todos"] = (acc["todos"] || 0) + 1;
      acc[p.categoria] = (acc[p.categoria] || 0) + 1;
      return acc;
    }, {});
  }, []);
  const filtrados = useMemo(
    () =>
      categoria === "todos"
        ? produtos
        : produtos.filter((p) => p.categoria === categoria),
    [categoria]
  );

  return (
    <section className="mt-12" aria-label="Lista de produtos filtrável">
      <CategoryTabs value={categoria} onChange={setCategoria} counts={counts} />
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtrados.map((p) => (
          <ProductCard key={p.id} produto={p} />
        ))}
      </div>
    </section>
  );
};
