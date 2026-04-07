"use client";

import { motion } from "framer-motion";
import { ShoppingCart, MessageCircle, Clock, ExternalLink } from "lucide-react";

export default function AdminPedidosPage() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl text-gold font-semibold">
          Pedidos e Orcamentos
        </h1>
        <p className="text-bark/50 text-sm mt-1">
          Acompanhe pedidos e orcamentos recebidos
        </p>
      </motion.div>

      {/* Info card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8 p-8 bg-warm-white rounded-2xl border border-cream"
      >
        <div className="flex flex-col items-center text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-green-600/10 rounded-2xl flex items-center justify-center mb-6">
            <MessageCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="font-display text-xl text-gold font-semibold">
            Pedidos via WhatsApp
          </h2>
          <p className="text-bark/50 text-sm mt-3 leading-relaxed">
            Quando os clientes finalizam o carrinho ou enviam orcamentos, a
            mensagem e enviada diretamente para o seu WhatsApp com todos os
            detalhes formatados.
          </p>
          <a
            href="https://wa.me/5562998231448"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Abrir WhatsApp
          </a>
        </div>
      </motion.div>

      {/* How it works */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 grid sm:grid-cols-3 gap-4"
      >
        <div className="p-6 bg-warm-white rounded-2xl border border-cream">
          <ShoppingCart className="w-6 h-6 text-sage mb-3" />
          <h3 className="font-medium text-gold">Pedidos do Carrinho</h3>
          <p className="text-xs text-bark/50 mt-2 leading-relaxed">
            Cliente monta o carrinho no site, preenche o nome e envia. Voce
            recebe a lista completa com quantidades e valor total no WhatsApp.
          </p>
        </div>
        <div className="p-6 bg-warm-white rounded-2xl border border-cream">
          <MessageCircle className="w-6 h-6 text-gold mb-3" />
          <h3 className="font-medium text-gold">Orcamentos</h3>
          <p className="text-xs text-bark/50 mt-2 leading-relaxed">
            Cliente preenche o formulario de orcamento com tipo de peca, cores,
            prazo e descricao. Tudo chega formatado no seu WhatsApp.
          </p>
        </div>
        <div className="p-6 bg-warm-white rounded-2xl border border-cream">
          <Clock className="w-6 h-6 text-mushroom mb-3" />
          <h3 className="font-medium text-gold">Proximo Passo</h3>
          <p className="text-xs text-bark/50 mt-2 leading-relaxed">
            Quando integrarmos um banco de dados, os pedidos aparecerao
            aqui automaticamente com status e historico completo.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
