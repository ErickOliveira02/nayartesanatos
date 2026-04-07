"use client";

import { useEffect } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatCurrency, cn } from "@/lib/utils";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const totalPrice = useCart((s) => s.totalPrice);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-bark/40 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-warm-white shadow-2xl transition-transform duration-500 ease-out flex flex-col",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cream">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-sage" />
            <h2 className="font-display text-xl font-semibold text-gold">Carrinho</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-cream transition-colors"
          >
            <X className="w-5 h-5 text-bark" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingBag className="w-16 h-16 text-sage/40" />
              <p className="text-bark/60 font-medium">Seu carrinho esta vazio</p>
              <p className="text-sm text-bark/40">
                Explore nossos produtos e adicione pecas magicas ao seu carrinho.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 rounded-xl bg-cream/50"
                >
                  <div className="w-20 h-20 rounded-lg bg-parchment flex-shrink-0 overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-bark truncate">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-sage font-medium mt-0.5">
                      {formatCurrency(item.product.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded-full bg-warm-white border border-cream flex items-center justify-center hover:border-moss transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-full bg-warm-white border border-cream flex items-center justify-center hover:border-moss transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-auto p-1.5 text-bark/40 hover:text-mushroom transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-cream px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg text-bark">Total</span>
              <span className="font-display text-xl font-bold text-gold">
                {formatCurrency(totalPrice())}
              </span>
            </div>
            <Link
              href="/carrinho"
              onClick={onClose}
              className="block w-full py-3.5 bg-moss hover:bg-moss-dark text-bark text-center font-medium rounded-xl transition-colors"
            >
              Finalizar Pedido
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
