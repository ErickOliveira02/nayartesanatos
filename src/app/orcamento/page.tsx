"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, MessageCircle } from "lucide-react";
import { openWhatsAppQuote } from "@/lib/whatsapp";

const PIECE_TYPES = [
  "Casinha Magica em Pote",
  "Boneco de Biscuit",
  "Cinzeiro Artesanal",
  "Incensario / Porta-Incenso",
  "Peca Decorativa",
  "Outro (descrever abaixo)",
];

export default function OrcamentoPage() {
  const [name, setName] = useState("");
  const [pieceType, setPieceType] = useState("");
  const [colors, setColors] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;
    openWhatsAppQuote(name, description, pieceType, colors, deadline);
    setSent(true);
  }

  return (
    <div className="pt-28 pb-24 px-4">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
              Encomenda
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-gold mt-3">
              Solicitar Orcamento
            </h1>
            <p className="mt-4 text-bark/60 max-w-md mx-auto">
              Quer uma peca exclusiva? Preencha o formulario e enviaremos
              sua solicitacao direto pelo WhatsApp.
            </p>
          </div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 mx-auto bg-moss/10 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-gold" />
              </div>
              <h2 className="font-display text-2xl text-gold">
                Orcamento Enviado!
              </h2>
              <p className="text-bark/60 mt-3 max-w-sm mx-auto">
                Sua solicitacao foi aberta no WhatsApp. Complete o envio
                e entraremos em contato em breve!
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 text-sm text-gold hover:text-gold-dark transition-colors"
              >
                Enviar outro orcamento
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-8 rounded-2xl bg-cream/50 border border-cream space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Como podemos te chamar?"
                    className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all"
                  />
                </div>

                {/* Piece type */}
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Tipo de Peca
                  </label>
                  <select
                    value={pieceType}
                    onChange={(e) => setPieceType(e.target.value)}
                    className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {PIECE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Colors */}
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Cores ou Estilo Desejado
                  </label>
                  <input
                    type="text"
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    placeholder="Ex: tons de verde e dourado, estilo floresta..."
                    className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all"
                  />
                </div>

                {/* Deadline */}
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Prazo Desejado
                  </label>
                  <input
                    type="text"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    placeholder="Ex: 2 semanas, ate dia 15/05..."
                    className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Descreva Sua Ideia *
                  </label>
                  <textarea
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Conte o que voce imagina... tema, referencias, tamanho, para quem e..."
                    rows={5}
                    className="w-full px-4 py-3 bg-warm-white border border-cream rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none focus:border-moss focus:ring-1 focus:ring-moss/30 transition-all resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Enviar Orcamento via WhatsApp
              </button>

              <p className="text-xs text-bark/40 text-center">
                O formulario sera formatado e aberto no WhatsApp para
                voce enviar diretamente.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
