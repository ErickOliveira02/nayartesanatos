"use client";

import { motion } from "framer-motion";
import { Package, ShoppingCart, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";

const STATS = [
  {
    label: "Produtos Cadastrados",
    value: products.length.toString(),
    icon: Package,
    color: "bg-moss",
    href: "/admin/produtos",
  },
  {
    label: "Pedidos Pendentes",
    value: "0",
    icon: ShoppingCart,
    color: "bg-gold",
    href: "/admin/pedidos",
  },
  {
    label: "Orcamentos Recebidos",
    value: "0",
    icon: Eye,
    color: "bg-mushroom",
    href: "/admin/pedidos",
  },
  {
    label: "Produtos em Destaque",
    value: products.filter((p) => p.featured).length.toString(),
    icon: TrendingUp,
    color: "bg-forest",
    href: "/admin/produtos",
  },
];

export default function AdminDashboard() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl text-gold font-semibold">
          Dashboard
        </h1>
        <p className="text-bark/50 text-sm mt-1">
          Visao geral da Nay Artesanatos Misticos
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={stat.href}
              className="block p-6 bg-warm-white rounded-2xl border border-cream hover:border-gold/30 transition-all hover:shadow-md group"
            >
              <div
                className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-4`}
              >
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="font-display text-3xl font-bold text-gold">
                {stat.value}
              </p>
              <p className="text-sm text-bark/50 mt-1">{stat.label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-12">
        <h2 className="font-display text-xl text-gold font-semibold mb-4">
          Acoes Rapidas
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/admin/produtos"
            className="p-6 bg-warm-white rounded-2xl border border-cream hover:border-moss/30 transition-all group"
          >
            <Package className="w-6 h-6 text-sage mb-3" />
            <h3 className="font-medium text-gold group-hover:text-sage transition-colors">
              Gerenciar Produtos
            </h3>
            <p className="text-xs text-bark/50 mt-1">
              Adicionar, editar ou remover produtos do catalogo.
            </p>
          </Link>
          <Link
            href="/admin/pedidos"
            className="p-6 bg-warm-white rounded-2xl border border-cream hover:border-moss/30 transition-all group"
          >
            <ShoppingCart className="w-6 h-6 text-gold mb-3" />
            <h3 className="font-medium text-gold group-hover:text-sage transition-colors">
              Ver Pedidos
            </h3>
            <p className="text-xs text-bark/50 mt-1">
              Acompanhar pedidos recebidos via WhatsApp.
            </p>
          </Link>
          <a
            href="https://wa.me/5562998231448"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 bg-warm-white rounded-2xl border border-cream hover:border-moss/30 transition-all group"
          >
            <Eye className="w-6 h-6 text-mushroom mb-3" />
            <h3 className="font-medium text-gold group-hover:text-sage transition-colors">
              Abrir WhatsApp
            </h3>
            <p className="text-xs text-bark/50 mt-1">
              Acessar conversas e pedidos no WhatsApp Business.
            </p>
          </a>
        </div>
      </div>

      {/* Recent products */}
      <div className="mt-12">
        <h2 className="font-display text-xl text-gold font-semibold mb-4">
          Produtos Recentes
        </h2>
        <div className="bg-warm-white rounded-2xl border border-cream overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cream">
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Produto
                  </th>
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Categoria
                  </th>
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Preco
                  </th>
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream">
                {products.slice(0, 5).map((product) => (
                  <tr key={product.id} className="hover:bg-cream/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-gold">
                        {product.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-bark/50">{product.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-sage font-medium">
                        R$ {product.price.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                          product.inStock
                            ? "bg-moss/10 text-sage"
                            : "bg-mushroom/10 text-mushroom"
                        }`}
                      >
                        {product.inStock ? "Disponivel" : "Esgotado"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
