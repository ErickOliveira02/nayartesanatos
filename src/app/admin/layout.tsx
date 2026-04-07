"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_PASSWORD = "40028922top";

const NAV_ITEMS = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/produtos", icon: Package, label: "Produtos" },
  { href: "/admin/pedidos", icon: ShoppingCart, label: "Pedidos" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const saved = sessionStorage.getItem("nay-admin-auth");
    if (saved === "true") setAuthenticated(true);
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      sessionStorage.setItem("nay-admin-auth", "true");
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  }

  function handleLogout() {
    setAuthenticated(false);
    sessionStorage.removeItem("nay-admin-auth");
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm p-8 bg-warm-white rounded-2xl shadow-lg border border-cream"
        >
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl text-gold font-semibold">
              Admin
            </h1>
            <p className="text-sm text-bark/50 mt-1">
              Nay Artesanatos Misticos
            </p>
          </div>
          <input
            type="password"
            placeholder="Senha de acesso"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={cn(
              "w-full px-4 py-3 border rounded-xl text-sm text-bark placeholder:text-bark/40 focus:outline-none transition-all",
              error
                ? "border-mushroom bg-mushroom/5"
                : "border-cream bg-cream/50 focus:border-moss focus:ring-1 focus:ring-moss/30"
            )}
          />
          {error && (
            <p className="text-xs text-mushroom mt-2">Senha incorreta.</p>
          )}
          <button
            type="submit"
            className="w-full mt-4 py-3 bg-moss hover:bg-moss-dark text-bark font-medium rounded-xl transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar - desktop */}
      <aside className="hidden md:flex w-64 bg-forest flex-col">
        <div className="p-6 border-b border-sage/20">
          <h1 className="font-display text-xl text-bark-light font-semibold">
            Nay Admin
          </h1>
          <p className="text-xs text-sage/50 mt-1">Painel de Gestao</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all",
                pathname === item.href
                  ? "bg-moss text-bark-light"
                  : "text-sage/70 hover:bg-sage/10 hover:text-bark-light"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-sage/20">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-sage/50 hover:text-bark-light hover:bg-sage/10 transition-all w-full"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
          <Link
            href="/"
            className="block text-center text-xs text-sage/40 mt-3 hover:text-gold transition-colors"
          >
            Voltar ao site
          </Link>
        </div>
      </aside>

      {/* Mobile sidebar */}
      <div
        className={cn(
          "md:hidden fixed inset-0 z-50 bg-bark/40 backdrop-blur-sm transition-opacity",
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setSidebarOpen(false)}
      />
      <aside
        className={cn(
          "md:hidden fixed left-0 top-0 bottom-0 z-50 w-64 bg-forest transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 flex items-center justify-between border-b border-sage/20">
          <h1 className="font-display text-xl text-bark-light font-semibold">
            Nay Admin
          </h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-sage/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all",
                pathname === item.href
                  ? "bg-moss text-bark-light"
                  : "text-sage/70 hover:bg-sage/10 hover:text-bark-light"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-sage/20">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-sage/50 hover:text-bark-light w-full"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile header */}
        <header className="md:hidden bg-warm-white border-b border-cream px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-cream transition-colors"
          >
            <Menu className="w-5 h-5 text-bark" />
          </button>
          <span className="font-display text-lg text-gold font-semibold">
            Admin
          </span>
        </header>

        <div className="flex-1 p-4 md:p-8">{children}</div>
      </div>
    </div>
  );
}
