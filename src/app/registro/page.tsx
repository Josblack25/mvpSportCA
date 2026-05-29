"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";

export default function Registro() {
  const { registerUser } = useMarketplace();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!termsAccepted) {
      setErrorMsg("Debes aceptar los Términos y Condiciones de Fideicomiso Mercado Sport.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      registerUser(name, email, role);
      setIsLoading(false);

      if (role === "seller") {
        // Sellers must complete verification
        router.push("/verificacion");
      } else {
        router.push("/dashboard/comprador");
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow flex items-center justify-center py-12 px-4 bg-surface-container-low">
        <div className="max-w-md w-full bg-white border border-outline-variant p-6 md:p-8 rounded-sm shadow-xl animate-fade-in font-body-md">
          <div className="text-center mb-8">
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest block mb-2 font-bold">
              Registro del Portal
            </span>
            <h2 className="font-headline-sm text-2xl font-black text-primary uppercase tracking-tight">
              MERCADO SPORT REGISTRO
            </h2>
            <p className="text-xs text-on-surface-variant mt-1 font-cta uppercase tracking-wider">Únete como comprador o socio vendedor certificado.</p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-error-container text-on-error-container border border-error/20 text-xs flex gap-2 items-center rounded-sm">
              <span className="material-symbols-outlined text-lg">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Nombre Completo</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Pérez Domínguez"
                className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary uppercase"
              />
            </div>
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
              <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Contraseña</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 8 caracteres"
                className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
              />
            </div>

            {/* Role selection tab */}
            <div className="mb-4">
              <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-2">Tipo de Cuenta</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole("buyer")}
                  className={`py-3 border flex flex-col items-center justify-center font-cta text-xs uppercase tracking-wider rounded-sm transition-all ${
                    role === "buyer"
                      ? "bg-primary text-white border-primary font-bold"
                      : "bg-surface text-primary border-outline-variant hover:border-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg mb-1">shopping_bag</span>
                  Comprar Equipos
                </button>
                <button
                  type="button"
                  onClick={() => setRole("seller")}
                  className={`py-3 border flex flex-col items-center justify-center font-cta text-xs uppercase tracking-wider rounded-sm transition-all ${
                    role === "seller"
                      ? "bg-primary text-white border-primary font-bold"
                      : "bg-surface text-primary border-outline-variant hover:border-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg mb-1">sell</span>
                  Vender Equipos
                </button>
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-2 text-xs text-on-surface-variant cursor-pointer font-cta uppercase tracking-wider text-[10px]">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                />
                <span className="leading-relaxed">
                  Acepto los términos de servicio, políticas de comisión del 10% y el sistema de fideicomiso Mercado Sport.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-cta uppercase font-black rounded-sm flex items-center justify-center gap-2 border border-primary cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                  Creando cuenta en Mercado Sport...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg font-variation-settings-fill">person_add</span>
                  Registrar Cuenta
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-on-surface-variant font-cta uppercase tracking-wider border-t border-outline-variant pt-4">
            ¿Ya tienes cuenta? <Link href="/login" className="text-secondary font-bold hover:text-secondary-fixed">Inicia sesión aquí</Link>
          </div>
        </div>
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
