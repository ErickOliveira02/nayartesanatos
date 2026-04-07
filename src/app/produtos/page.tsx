"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2 } from "lucide-react";
import { CATEGORY_LABELS } from "@/types";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/products/ProductCard";

const CATEGORIES: Array<{ value: string; label: string }> = [
  { value: "todos", label: "Todos" },
  ...Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
];

export default function ProdutosPage() {
  const { products, loading } = useProducts();
  const [filter, setFilter] = useState("todos");
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => {
    const matchCategory = filter === "todos" || p.category === filter;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="pt-28 pb-24 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Catalogo
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-gold mt-3">
            Nossos Produtos
          </h1>
          <p className="mt-4 text-bark/60 max-w-md mx-auto">
            Pecas artesanais feitas com amor, intencao e detalhes unicos.
            Encontre a magia perfeita para voce.
          </p>
        </motion.div>

        <div className="mb-10 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-bark/40" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-cream/50 border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-300 ${
                  filter === cat.value
                    ? "bg-moss text-bark"
                    : "bg-cream text-bark/70 hover:bg-moss/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-bark/40 text-lg">Nenhum produto encontrado.</p>
            <button
              onClick={() => {
                setFilter("todos");
                setSearch("");
              }}
              className="mt-4 text-sm text-gold hover:text-gold-dark transition-colors"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
