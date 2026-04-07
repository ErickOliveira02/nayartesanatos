"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest pt-20">
      {/* Solid background - no image */}

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/40 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.7,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/20 text-gold text-xs font-medium tracking-wider uppercase mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Feito a mao com intencao
          </motion.div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-light text-bark-light leading-[0.95] tracking-tight">
            Pequenos mundos
            <br />
            <span className="font-semibold text-gold">magicos</span>
          </h1>

          <p className="mt-6 text-sage/80 text-lg sm:text-xl max-w-lg mx-auto leading-relaxed font-light">
            Artesanato mistico que transforma imaginacao em forma.
            Cada peca carrega historia, intencao e um toque de magia.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/produtos"
              className="px-8 py-3.5 bg-gold hover:bg-gold-dark text-bark font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
            >
              Ver Produtos
            </Link>
            <Link
              href="/orcamento"
              className="px-8 py-3.5 border border-sage/30 text-sage hover:border-gold hover:text-gold font-medium rounded-full transition-all duration-300"
            >
              Fazer Orcamento
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-sage/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
