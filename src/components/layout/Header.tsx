"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import CartDrawer from "@/components/cart/CartDrawer";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/produtos", label: "Produtos" },
  { href: "/orcamento", label: "Orcamento" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const totalItems = useCart((s) => s.totalItems);
  const isOpen = useCart((s) => s.isOpen);
  const toggleCart = useCart((s) => s.toggleCart);

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isAdmin) return null;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-cream shadow-sm"
            : "bg-cream"
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/images/logo.jpg"
                alt="Nay Artesanatos Misticos"
                width={48}
                height={48}
                className="rounded-full ring-2 ring-gold/30 group-hover:ring-gold transition-all duration-300"
              />
              <div className="hidden sm:block">
                <span className="font-display text-2xl font-semibold text-gold tracking-wide">
                  NAY
                </span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-sage font-medium -mt-1">
                  Artesanatos Misticos
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                    pathname === link.href
                      ? "bg-moss text-bark"
                      : "text-bark hover:bg-moss/10 hover:text-gold"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleCart}
                className="relative p-2.5 rounded-full hover:bg-moss/10 transition-colors"
                aria-label="Carrinho"
              >
                <ShoppingBag className="w-5 h-5 text-bark" />
                {totalItems() > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-mushroom text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems()}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2.5 rounded-full hover:bg-moss/10 transition-colors"
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5 text-bark" />
                ) : (
                  <Menu className="w-5 h-5 text-bark" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-500 bg-warm-white/98 backdrop-blur-md",
            mobileOpen ? "max-h-80 border-b border-cream" : "max-h-0"
          )}
        >
          <div className="px-4 pb-4 pt-2 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  pathname === link.href
                    ? "bg-moss text-bark"
                    : "text-bark hover:bg-cream"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <CartDrawer open={isOpen} onClose={() => toggleCart()} />
    </>
  );
}
