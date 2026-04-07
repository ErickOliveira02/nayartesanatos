"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Mail } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactCTA() {
  return (
    <section className="py-24 px-4 bg-forest relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Vamos Criar Juntos
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-bark-light mt-3 leading-tight">
            Quer uma peca
            <br />
            <span className="text-gold">personalizada?</span>
          </h2>
          <p className="mt-6 text-sage/70 max-w-lg mx-auto leading-relaxed">
            Cada encomenda e unica. Conte-me sua ideia, escolha cores, temas e
            referencias — e juntos vamos criar algo magico e especial para voce.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/orcamento"
              className="px-8 py-3.5 bg-gold hover:bg-gold-dark text-bark font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
            >
              Solicitar Orcamento
            </Link>
            <a
              href="https://wa.me/5562998231448"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-sage/30 text-sage hover:border-gold hover:text-gold font-medium rounded-full transition-all duration-300 inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8">
            <a
              href="https://wa.me/5562998231448"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-sage/50 hover:text-gold transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-sage/20 group-hover:border-gold/40 flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-xs">(62) 99823-1448</span>
            </a>
            <a
              href="https://instagram.com/nay_.artesanatos"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-sage/50 hover:text-gold transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-sage/20 group-hover:border-gold/40 flex items-center justify-center transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <span className="text-xs">@nay_.artesanatos</span>
            </a>
            <a
              href="mailto:nayartesanatosmisticos@gmail.com"
              className="flex flex-col items-center gap-2 text-sage/50 hover:text-gold transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-sage/20 group-hover:border-gold/40 flex items-center justify-center transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs">E-mail</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
