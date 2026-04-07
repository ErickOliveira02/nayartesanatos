"use client";

import Image from "next/image";
import { ShoppingBag, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/store/cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem);

  return (
    <div className={`group bg-warm-white rounded-2xl overflow-hidden border border-cream hover:border-gold/30 transition-all duration-500 hover:shadow-lg hover:shadow-gold/5 ${!product.inStock ? "opacity-75" : ""}`}>
      {/* Image */}
      <div className="relative aspect-square bg-parchment overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-transform duration-700 ${product.inStock ? "group-hover:scale-105" : "grayscale-[30%]"}`}
        />
        {!product.inStock && (
          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 bg-mushroom/90 text-white text-[10px] font-semibold uppercase tracking-wider rounded-full">
            Esgotado
          </span>
        )}
        {product.inStock && product.customizable && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 bg-gold/90 text-bark text-[10px] font-semibold uppercase tracking-wider rounded-full">
            <Sparkles className="w-3 h-3" />
            Personalizavel
          </span>
        )}
        {product.inStock && (
          <button
            onClick={() => addItem(product)}
            className="absolute bottom-3 right-3 w-10 h-10 bg-moss text-bark rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-moss-dark"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-gold leading-tight">
          {product.name}
        </h3>
        <p className="mt-1.5 text-xs text-bark/50 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-sage">
            {formatCurrency(product.price)}
          </span>
          {product.inStock ? (
            <button
              onClick={() => addItem(product)}
              className="text-xs font-medium text-gold hover:text-gold-dark transition-colors"
            >
              + Carrinho
            </button>
          ) : (
            <span className="text-xs font-medium text-mushroom">
              Indisponivel
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
