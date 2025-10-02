"use client";
import React from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  counts?: Record<string, number>;
}

const categorias = [
  { id: "todos", label: "Todos" },
  { id: "cafes", label: "Cafés" },
  { id: "lanches", label: "Lanches" },
  { id: "cafes-em-saco", label: "Cafés em Saco" },
  { id: "vestuario", label: "Vestuários" },
  { id: "xicaras", label: "Xícaras" },
  { id: "cheesecakes", label: "Cheesecakes" },
];

export const CategoryTabs: React.FC<Props> = ({
  value,
  onChange,
  counts,
}: Props) => {
  return (
    <div
      className="mt-8 flex w-full gap-2 overflow-x-auto pb-2"
      role="tablist"
      aria-label="Categorias de produtos"
    >
      {categorias.map((cat) => {
        const active = cat.id === value;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(cat.id)}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium transition ${
              active
                ? "bg-cafe-600 text-white border-cafe-600"
                : "hover:bg-cafe-100 dark:hover:bg-neutral-800"
            }`}
          >
            {cat.label}
            {counts?.[cat.id] !== undefined && (
              <span className="ml-1 opacity-60">({counts[cat.id]})</span>
            )}
          </button>
        );
      })}
    </div>
  );
};
