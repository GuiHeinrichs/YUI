"use client";
import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

export const CartDrawer: React.FC = () => {
  const { itens, total, remover, atualizarQuantidade, limpar } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      if (e.detail?.toggle) setOpen((o) => !o);
      else setOpen(true);
    };
    // @ts-ignore
    window.addEventListener("cart:open", handler as any);
    return () => window.removeEventListener("cart:open", handler as any);
  }, []);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      } `}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-label="Fechar carrinho"
      />
      <aside
        className={`absolute right-0 top-0 h-full w-80 max-w-[90%] transform bg-white dark:bg-neutral-900 shadow-xl transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Carrinho de compras"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="text-sm font-semibold tracking-tight">Seu Carrinho</h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fechar"
            className="text-xs opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
        <div className="flex h-[calc(100%-130px)] flex-col overflow-y-auto px-4 py-3 gap-3">
          {itens.length === 0 && (
            <p className="text-xs opacity-70">Carrinho vazio.</p>
          )}
          {itens.map((i) => (
            <div
              key={i.produto.id}
              className="flex gap-3 rounded-md border p-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded bg-gradient-to-br from-cafe-200 to-cafe-300 dark:from-cafe-700 dark:to-cafe-800 text-lg">
                ☕
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium leading-tight">
                  {i.produto.nome}
                </p>
                <p className="mt-0.5 text-[10px] opacity-60">
                  R$ {i.produto.preco.toFixed(2)}
                </p>
                <div className="mt-1 flex items-center gap-1">
                  <input
                    type="number"
                    min={1}
                    value={i.quantidade}
                    onChange={(e) =>
                      atualizarQuantidade(
                        i.produto.id,
                        Number(e.target.value) || 1
                      )
                    }
                    className="w-14 rounded border bg-transparent px-1 py-0.5 text-[10px]"
                    aria-label={`Quantidade de ${i.produto.nome}`}
                  />
                  <button
                    onClick={() => remover(i.produto.id)}
                    className="text-[10px] underline opacity-70 hover:opacity-100"
                  >
                    Remover
                  </button>
                </div>
              </div>
              <div className="text-xs font-semibold">
                R$ {(i.produto.preco * i.quantidade).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t p-4 text-xs">
          <div className="mb-2 flex items-center justify-between font-medium">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={limpar}
              disabled={!itens.length}
              className="flex-1 rounded border px-3 py-2 font-medium disabled:opacity-40"
            >
              Limpar
            </button>
            <button
              className="flex-1 rounded bg-cafe-600 px-3 py-2 font-medium text-white disabled:opacity-40"
              disabled={!itens.length}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export function openCart(toggle?: boolean) {
  // @ts-ignore
  window.dispatchEvent(new CustomEvent("cart:open", { detail: { toggle } }));
}
