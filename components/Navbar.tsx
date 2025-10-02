"use client";
import React from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useCart } from "../context/CartContext";
import { openCart } from "./CartDrawer";

export const Navbar: React.FC = () => {
  const { itens } = useCart();
  const quantidade = itens.reduce(
    (a: number, i: { quantidade: number }) => a + i.quantidade,
    0
  );
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 dark:bg-neutral-900/70 border-b">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          YUI Coffee
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => openCart()}
            aria-label="Abrir carrinho"
            className="relative text-sm font-medium"
          >
            🛒
            {quantidade > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-cafe-600 px-1.5 text-[10px] text-white">
                {quantidade}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};
