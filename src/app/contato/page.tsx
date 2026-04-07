"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Heart,
} from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import Link from "next/link";

const CONTACT_METHODS = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "(62) 99823-1448",
    description: "Resposta rapida para duvidas e pedidos.",
    href: "https://wa.me/5562998231448",
    color: "bg-green-600",
  },
  {
    icon: InstagramIcon,
    title: "Instagram",
    detail: "@nay_.artesanatos",
    description: "Acompanhe novidades, bastidores e lancamentos.",
    href: "https://instagram.com/nay_.artesanatos",
    color: "bg-pink-600",
  },
  {
    icon: Mail,
    title: "E-mail",
    detail: "nayartesanatosmisticos@gmail.com",
    description: "Para parcerias, encomendas especiais e orcamentos.",
    href: "mailto:nayartesanatosmisticos@gmail.com",
    color: "bg-gold",
  },
];

const FAQS = [
  {
    q: "Quanto tempo leva para produzir uma peca?",
    a: "O prazo varia de acordo com a complexidade. Pecas simples: 3-5 dias. Personalizadas: 7-15 dias. Sempre informamos o prazo antes de iniciar.",
  },
  {
    q: "Posso pedir uma peca personalizada?",
    a: "Sim! Trabalhamos com encomendas sob medida. Basta nos enviar sua ideia com referencias, cores e tema desejado.",
  },
  {
    q: "Como funciona o pagamento?",
    a: "Aceitamos Pix, transferencia bancaria e cartao. Para encomendas, solicitamos um sinal para iniciar a producao.",
  },
  {
    q: "Fazem entrega?",
    a: "Sim! Enviamos para todo o Brasil via Correios ou transportadora. Combinamos a melhor opcao no momento do pedido.",
  },
];

export default function ContatoPage() {
  return (
    <div className="pt-28 pb-24 px-4">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Fale Conosco
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-gold mt-3">
            Contato
          </h1>
          <p className="mt-4 text-bark/60 max-w-md mx-auto">
            Estamos sempre prontos para conversar sobre magia, arte e
            criacao. Escolha o melhor canal para voce.
          </p>
        </motion.div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {CONTACT_METHODS.map((method, i) => (
            <motion.a
              key={method.title}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-cream/50 border border-cream hover:border-gold/30 transition-all duration-500 hover:shadow-lg hover:shadow-gold/5 text-center group"
            >
              <div
                className={`w-14 h-14 ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
              >
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold text-gold">
                {method.title}
              </h3>
              <p className="text-sm text-sage font-medium mt-1">
                {method.detail}
              </p>
              <p className="text-xs text-bark/50 mt-3">{method.description}</p>
            </motion.a>
          ))}
        </div>

        {/* Info cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          <div className="p-8 rounded-2xl bg-forest text-sage/80">
            <Clock className="w-6 h-6 text-gold mb-4" />
            <h3 className="font-display text-xl text-bark-light font-semibold">
              Horario de Atendimento
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              Segunda a Sexta: 9h - 18h
              <br />
              Sabado: 9h - 13h
              <br />
              Mensagens fora do horario serao respondidas no proximo dia util.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-forest text-sage/80">
            <MapPin className="w-6 h-6 text-gold mb-4" />
            <h3 className="font-display text-xl text-bark-light font-semibold">
              Localizacao
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              Goiania - GO
              <br />
              Atendimento online para todo o Brasil.
              <br />
              Envios via Correios e transportadora.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl text-gold text-center mb-10">
            Perguntas Frequentes
          </h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl bg-cream/50 border border-cream"
              >
                <h3 className="font-display text-lg font-semibold text-gold">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm text-bark/60 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-bark/50 flex items-center justify-center gap-1">
            Nao encontrou o que procurava?{" "}
            <Heart className="w-4 h-4 text-mushroom" />
          </p>
          <Link
            href="/orcamento"
            className="inline-block mt-4 px-8 py-3.5 bg-gold hover:bg-gold-dark text-bark font-medium rounded-full transition-all"
          >
            Solicitar Orcamento Personalizado
          </Link>
        </div>
      </div>
    </div>
  );
}
