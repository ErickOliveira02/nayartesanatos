"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, Phone, Heart } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-forest text-sage/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.jpg"
                alt="Nay"
                width={44}
                height={44}
                className="rounded-full ring-2 ring-gold/30"
              />
              <div>
                <span className="font-display text-2xl font-semibold text-bark-light">Nay</span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-sage">
                  Artesanatos Misticos
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-sage/70 max-w-xs">
              Pequenos mundos magicos feitos a mao. Cada peca carrega historia, intencao e
              um toque de magia.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-display text-lg text-bark-light">Navegacao</h3>
            <div className="flex flex-col gap-2">
              {[
                { href: "/", label: "Inicio" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/produtos", label: "Produtos" },
                { href: "/orcamento", label: "Orcamento" },
                { href: "/contato", label: "Contato" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-gold transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-lg text-bark-light">Contato</h3>
            <div className="space-y-3">
              <a
                href="https://wa.me/5562998231448"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
                (62) 99823-1448
              </a>
              <a
                href="https://instagram.com/nay_.artesanatos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-gold transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                @nay_.artesanatos
              </a>
              <a
                href="mailto:nayartesanatosmisticos@gmail.com"
                className="flex items-center gap-2 text-sm hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4" />
                nayartesanatosmisticos@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-sage/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sage/50">
            &copy; {new Date().getFullYear()} Nay Artesanatos Misticos. Todos os direitos reservados.
          </p>
          <p className="text-xs text-sage/50 flex items-center gap-1">
            Feito com <Heart className="w-3 h-3 text-mushroom" /> e magia
          </p>
        </div>
      </div>
    </footer>
  );
}
