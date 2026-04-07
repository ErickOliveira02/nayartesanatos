"use client";

import { motion } from "framer-motion";
import { Lightbulb, Hand, Clock, Paintbrush, CheckCircle } from "lucide-react";

const STEPS = [
  {
    icon: Lightbulb,
    title: "Criação",
    description: "Planejamento e conceito da peça, respeitando a identidade mística.",
  },
  {
    icon: Hand,
    title: "Modelagem",
    description: "Cada forma é esculpida manualmente com cuidado e atenção.",
  },
  {
    icon: Clock,
    title: "Secagem",
    description: "Tempo natural de cura para garantir durabilidade e qualidade.",
  },
  {
    icon: Paintbrush,
    title: "Pintura",
    description: "Cores e detalhes aplicados à mão com acabamento artesanal.",
  },
  {
    icon: CheckCircle,
    title: "Finalização",
    description: "Revisão final, acabamento e preparação para envio.",
  },
];

export default function Process() {
  return (
    <section className="py-24 px-4 bg-warm-white">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Processo
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-gold mt-3">
            Como Cada Peça Nasce
          </h2>
          <p className="mt-4 text-bark/60 max-w-md mx-auto">
            Por ser artesanal, cada etapa é respeitada com tempo e dedicação,
            garantindo exclusividade.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`md:flex items-center gap-8 md:mb-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${
                    i % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <h3 className="font-display text-xl font-semibold text-gold">
                    {step.title}
                  </h3>
                  <p className="text-bark/60 mt-1 text-sm">{step.description}</p>
                </div>

                <div className="relative z-10 mx-auto my-4 md:my-0 w-14 h-14 rounded-full bg-cream flex items-center justify-center ring-4 ring-warm-white">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
