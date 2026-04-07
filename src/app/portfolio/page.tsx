"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Loader2 } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { CATEGORY_LABELS, ProductCategory } from "@/types";

const CATEGORIES: Array<{ value: string; label: string }> = [
  { value: "todos", label: "Todos" },
  ...Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
];

export default function PortfolioPage() {
  const { products, loading } = useProducts();
  const [filter, setFilter] = useState("todos");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    filter === "todos"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="pt-28 pb-24 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Galeria
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-gold mt-3">
            Portfolio
          </h1>
          <p className="mt-4 text-bark/60 max-w-md mx-auto">
            Cada peca conta uma historia. Explore o universo mistico e encantado
            da Nay Artesanatos.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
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

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
          </div>
        ) : (
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setLightbox(product.images[0])}
                >
                  <div className="relative rounded-2xl overflow-hidden bg-parchment">
                    <div className="aspect-square">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-bark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="font-display text-lg text-bark-light font-semibold">
                          {product.name}
                        </h3>
                        <p className="text-sage/80 text-xs mt-1">
                          {
                            CATEGORY_LABELS[
                              product.category as ProductCategory
                            ]
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <p className="text-center text-bark/40 mt-16">
            Nenhuma peca encontrada nessa categoria.
          </p>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-forest/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 text-bark-light/80 hover:text-bark-light"
              onClick={() => setLightbox(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-3xl max-h-[85vh] rounded-2xl overflow-hidden"
            >
              <Image
                src={lightbox}
                alt="Portfolio"
                width={800}
                height={800}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
