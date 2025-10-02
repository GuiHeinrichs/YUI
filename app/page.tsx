import React from "react";
import { Hero } from "../components/Hero";
import { produtos } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { ProductsInteractive } from "./page.client";

export default function HomePage() {
  const destaques = produtos.filter((p) => p.destaque);
  return (
    <>
      <Hero />
      {destaques.length > 0 && (
        <section className="mt-10" aria-labelledby="destaques-heading">
          <h2
            id="destaques-heading"
            className="text-xl font-semibold tracking-tight"
          >
            Destaques
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {destaques.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
        </section>
      )}
      <ProductsInteractive />
    </>
  );
}
