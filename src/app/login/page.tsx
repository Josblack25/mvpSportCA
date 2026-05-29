"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";

export default function Login() {
  const { loginUser } = useMarketplace();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      // Look up user or register a default buyer if they enter a custom email for demo
      const success = loginUser(email, "buyer");
      setIsLoading(false);
      
      if (success) {
        // Redirect based on role
        if (email.toLowerCase().includes("admin")) {
          router.push("/admin");
        } else if (email.toLowerCase().includes("vendedor")) {
          router.push("/dashboard/vendedor");
        } else {
          router.push("/dashboard/comprador");
        }
      } else {
        setErrorMsg("Credenciales inválidas. Para demostración, usa los accesos rápidos inferiores.");
      }
    }, 1000);
  };

  const handleQuickLogin = (emailAddress: string) => {
    setEmail(emailAddress);
    setPassword("demo1234");
    setIsLoading(true);
    setTimeout(() => {
      loginUser(emailAddress);
      setIsLoading(false);
      if (emailAddress.includes("admin")) {
        router.push("/admin");
      } else if (emailAddress.includes("vendedor")) {
        router.push("/dashboard/vendedor");
      } else {
        router.push("/dashboard/comprador");
      }
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow flex items-center justify-center py-12 px-4 bg-surface-container-low">
        <div className="max-w-md w-full bg-white border border-outline-variant p-6 md:p-8 rounded-sm shadow-xl animate-fade-in font-body-md">
          <div className="text-center mb-8">
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest block mb-2 font-bold">
              Control de Accesos
            </span>
            <h2 className="font-headline-sm text-2xl font-black text-primary uppercase tracking-tight">
              MERCADO SPORT ACCESO
            </h2>
            <p className="text-xs text-on-surface-variant mt-1">Ingresa a tu portal seguro para gestionar tus equipos o compras.</p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-error-container text-on-error-container border border-error/20 text-xs flex gap-2 items-center rounded-sm">
              <span className="material-symbols-outlined text-lg">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Correo Electrónico</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary">Contraseña</label>
                <Link href="#" className="text-[10px] text-secondary hover:text-secondary-fixed font-cta uppercase tracking-wider">¿Olvidaste tu contraseña?</Link>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-cta uppercase font-black rounded-sm flex items-center justify-center gap-2 border border-primary cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                  Autenticando portal seguro...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg font-variation-settings-fill">login</span>
                  Iniciar Sesión
                </>
              )}
            </button>
          </form>

          {/* DEMO QUICK ACESS CARD */}
          <div className="mt-8 border-t border-outline-variant pt-6">
            <span className="font-label-technical text-primary text-[10px] uppercase tracking-widest block mb-3 font-bold text-center">
              ENTRADAS RÁPIDAS DE DEMOSTRACIÓN
            </span>
            <div className="space-y-2">
              <button
                onClick={() => handleQuickLogin("comprador@mercadosport.com")}
                className="w-full py-2.5 px-3 bg-surface hover:bg-secondary-container hover:text-on-secondary-container border border-outline-variant hover:border-secondary text-left text-xs font-cta uppercase tracking-wider rounded-sm flex justify-between items-center transition-colors"
              >
                <span className="font-bold">1. Comprador (Diego)</span>
                <span className="text-[9px] font-label-technical text-on-surface-variant">comprador@mercadosport.com</span>
              </button>
              <button
                onClick={() => handleQuickLogin("vendedor@mercadosport.com")}
                className="w-full py-2.5 px-3 bg-surface hover:bg-secondary-container hover:text-on-secondary-container border border-outline-variant hover:border-secondary text-left text-xs font-cta uppercase tracking-wider rounded-sm flex justify-between items-center transition-colors"
              >
                <span className="font-bold">2. Vendedor (Sofía)</span>
                <span className="text-[9px] font-label-technical text-on-surface-variant">vendedor@mercadosport.com</span>
              </button>
              <button
                onClick={() => handleQuickLogin("admin@mercadosport.com")}
                className="w-full py-2.5 px-3 bg-surface hover:bg-secondary-container hover:text-on-secondary-container border border-outline-variant hover:border-secondary text-left text-xs font-cta uppercase tracking-wider rounded-sm flex justify-between items-center transition-colors"
              >
                <span className="font-bold">3. Admin/Inspector (Mauricio)</span>
                <span className="text-[9px] font-label-technical text-on-surface-variant">admin@mercadosport.com</span>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-on-surface-variant font-cta uppercase tracking-wider">
            ¿No tienes cuenta? <Link href="/registro" className="text-secondary font-bold hover:text-secondary-fixed">Regístrate aquí</Link>
          </div>
        </div>
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
