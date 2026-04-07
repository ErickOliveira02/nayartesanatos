"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { useFeaturedProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/products/ProductCard";

export default function FeaturedProducts() {
  const { products: featured, loading } = useFeaturedProducts();

  return (
    <section className="py-24 px-4 bg-cream/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Colecao
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-gold mt-3">
            Pecas em Destaque
          </h2>
          <p className="mt-4 text-bark/60 max-w-md mx-auto">
            Cada criacao e unica e irrepetivel, feita com atencao aos detalhes e
            acabamento cuidadoso.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-moss hover:bg-moss-dark text-bark font-medium rounded-full transition-all duration-300 group"
          >
            Ver Todos os Produtos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
