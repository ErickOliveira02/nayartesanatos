"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Moon, Sparkles, Heart } from "lucide-react";

const PILLARS = [
  {
    icon: Moon,
    title: "Magia Natural",
    description: "Uma magia suave, conectada a natureza e a intuição.",
  },
  {
    icon: Leaf,
    title: "Floresta Encantada",
    description: "Um universo visual de refúgio, fantasia e aconchego.",
  },
  {
    icon: Sparkles,
    title: "Mundo Fantástico",
    description: "Fadas, duendes, criaturas e elementos imaginários.",
  },
  {
    icon: Heart,
    title: "Mistério Acolhedor",
    description: "Algo mágico, seguro, delicado e envolvente.",
  },
];

export default function About() {
  return (
    <section className="py-24 px-4 bg-warm-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-forest overflow-hidden ring-4 ring-gold/20">
              <Image
                src="/images/logo.jpg"
                alt="Nay Artesanatos Místicos"
                width={224}
                height={224}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gold/10 rounded-full blur-2xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-moss/10 rounded-full blur-2xl" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
              Sobre a Marca
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-gold mt-3 leading-tight">
              Arte que nasce da
              <br />
              <span className="text-gold">intuição</span>
            </h2>
            <p className="mt-6 text-bark/70 leading-relaxed">
              A Nay Artesanatos Místicos é uma marca de artesanato autoral que transforma
              imaginação, natureza e simbolismo em peças únicas feitas à mão. Inspirada na
              magia antiga, na delicadeza do invisível e na estética da floresta encantada.
            </p>
            <p className="mt-4 text-bark/70 leading-relaxed">
              Cada peça carrega um pouco de mistério, acolhimento e intenção — como se
              fosse parte de um pequeno mundo mágico acessível no cotidiano.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="space-y-2"
                >
                  <pillar.icon className="w-5 h-5 text-gold" />
                  <h3 className="font-display text-lg font-semibold text-gold">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-bark/60 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
