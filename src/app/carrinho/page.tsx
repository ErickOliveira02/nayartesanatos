"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "@/store/cart";
import { formatCurrency } from "@/lib/utils";
import { openWhatsAppOrder } from "@/lib/whatsapp";

export default function CarrinhoPage() {
  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const clearCart = useCart((s) => s.clearCart);
  const totalPrice = useCart((s) => s.totalPrice);

  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  function handleCheckout() {
    if (!name.trim()) return;
    openWhatsAppOrder(items, name, notes);
    clearCart();
  }

  return (
    <div className="pt-28 pb-24 px-4">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 text-sm text-bark/60 hover:text-sage transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Continuar Comprando
          </Link>

          <h1 className="font-display text-4xl text-gold mb-8">Seu Carrinho</h1>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-20 h-20 text-sage/30 mx-auto" />
              <h2 className="font-display text-2xl text-gold mt-6">
                Carrinho vazio
              </h2>
              <p className="text-bark/50 mt-2">
                Explore nossos produtos e adicione pecas magicas!
              </p>
              <Link
                href="/produtos"
                className="inline-block mt-6 px-8 py-3 bg-moss text-bark rounded-full hover:bg-moss-dark transition-colors"
              >
                Ver Produtos
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    className="flex gap-4 p-4 rounded-2xl bg-cream/50 border border-cream"
                  >
                    <div className="w-24 h-24 rounded-xl bg-parchment flex-shrink-0 overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg font-semibold text-gold">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-sage font-medium mt-1">
                        {formatCurrency(item.product.price)} cada
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1
                            )
                          }
                          className="w-8 h-8 rounded-full bg-warm-white border border-cream flex items-center justify-center hover:border-moss transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-medium text-bark w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1
                            )
                          }
                          className="w-8 h-8 rounded-full bg-warm-white border border-cream flex items-center justify-center hover:border-moss transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="ml-auto font-display text-lg font-bold text-gold">
                          {formatCurrency(
                            item.product.price * item.quantity
                          )}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-2 text-bark/30 hover:text-mushroom transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Checkout sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-28 p-6 rounded-2xl bg-cream/50 border border-cream space-y-5">
                  <h2 className="font-display text-xl font-semibold text-gold">
                    Resumo do Pedido
                  </h2>

                  <div className="space-y-2 text-sm">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex justify-between text-bark/70"
                      >
                        <span className="truncate mr-2">
                          {item.quantity}x {item.product.name}
                        </span>
                        <span className="flex-shrink-0">
                          {formatCurrency(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-cream pt-4 flex justify-between items-center">
                    <span className="font-display text-lg text-bark">
                      Total
                    </span>
                    <span className="font-display text-2xl font-bold text-gold">
                      {formatCurrency(totalPrice())}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Seu nome *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all"
                    />
                    <textarea
                      placeholder="Observacoes (opcional)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all resize-none"
                    />
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={!name.trim()}
                    className="w-full py-3.5 bg-green-600 hover:bg-green-700 disabled:bg-cream disabled:text-bark/30 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar Pedido via WhatsApp
                  </button>

                  <p className="text-[11px] text-bark/40 text-center">
                    Seu pedido sera enviado formatado para o nosso WhatsApp.
                    Entraremos em contato para confirmar.
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
