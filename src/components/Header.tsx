"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useMarketplace } from "@/context/MarketplaceContext";

interface HeaderProps {
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  const { currentUser, setRole, products } = useMarketplace();
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Count items bought by user that are active in escrow
  const activeOrdersCount = products.filter(
    p => p.buyerId === currentUser?.id && p.escrowStatus !== "available" && p.escrowStatus !== "completed" && p.escrowStatus !== "cancelled"
  ).length;

  return (
    <header className="bg-surface-container-lowest sticky top-0 z-50 border-b border-outline-variant">
      <div className="flex justify-between items-center w-full px-4 md:px-margin-desktop py-4 max-w-container-max mx-auto">
        {/* Brand Logo */}
        <Link href="/" className="font-headline-sm text-headline-sm font-black tracking-tighter text-primary">
          MERCADO SPORT
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-10">
          <Link 
            href="/catalogo?category=Ciclismo" 
            className={`font-cta text-cta uppercase tracking-widest transition-colors duration-200 ${
              activeTab === "ciclismo" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-secondary"
            }`}
          >
            Ciclismo
          </Link>
          <Link 
            href="/catalogo?category=Golf" 
            className={`font-cta text-cta uppercase tracking-widest transition-colors duration-200 ${
              activeTab === "golf" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-secondary"
            }`}
          >
            Golf
          </Link>
          <Link 
            href="/catalogo?category=Outdoor" 
            className={`font-cta text-cta uppercase tracking-widest transition-colors duration-200 ${
              activeTab === "outdoor" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-secondary"
            }`}
          >
            Outdoor
          </Link>
          <Link 
            href="/catalogo" 
            className={`font-cta text-cta uppercase tracking-widest transition-colors duration-200 ${
              !activeTab ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-secondary"
            }`}
          >
            Catálogo completo
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6 relative">
          {currentUser && currentUser.role === "buyer" && (
            <Link 
              href="/dashboard/comprador" 
              className="relative material-symbols-outlined text-on-surface-variant hover:text-primary transition-transform active:scale-95 text-2xl"
            >
              shopping_cart
              {activeOrdersCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-secondary text-primary font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {activeOrdersCount}
                </span>
              )}
            </Link>
          )}

          {currentUser ? (
            <div className="relative">
              <button 
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-all active:scale-95 font-cta text-cta uppercase tracking-widest"
              >
                {currentUser.avatarUrl ? (
                  <img 
                    src={currentUser.avatarUrl} 
                    alt={currentUser.name} 
                    className="w-8 h-8 rounded-full border border-outline-variant object-cover"
                  />
                ) : (
                  <span className="material-symbols-outlined text-2xl">account_circle</span>
                )}
                <span className="hidden sm:inline text-sm">{currentUser.name.split(" ")[0]}</span>
              </button>

              {showUserDropdown && (
                <div className="absolute right-0 mt-3 w-56 bg-surface-container-lowest border border-outline-variant rounded-sm shadow-xl py-2 z-50 animate-fade-in">
                  <div className="px-4 py-2 border-b border-outline-variant">
                    <p className="font-bold text-sm text-primary">{currentUser.name}</p>
                    <p className="text-xs text-on-surface-variant truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-[10px] bg-secondary-fixed text-on-secondary-fixed rounded-sm font-label-technical uppercase">
                      {currentUser.role === "admin" ? "ADMIN / INSPECTOR" : currentUser.role === "seller" ? "VENDEDOR" : "COMPRADOR"}
                    </span>
                  </div>

                  {currentUser.role === "buyer" && (
                    <>
                      <Link href="/dashboard/comprador" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">dashboard</span>
                        Mi Panel de Compras
                      </Link>
                      <Link href="/catalogo" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">local_mall</span>
                        Explorar Equipos
                      </Link>
                    </>
                  )}

                  {currentUser.role === "seller" && (
                    <>
                      <Link href="/dashboard/vendedor" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">dashboard</span>
                        Mi Panel de Ventas
                      </Link>
                      <Link href="/dashboard/vendedor/publicar" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">add_box</span>
                        Publicar Producto
                      </Link>
                      <Link href="/verificacion" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">verified_user</span>
                        Verificar Identidad
                      </Link>
                    </>
                  )}

                  {currentUser.role === "admin" && (
                    <>
                      <Link href="/admin" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                        Panel Administrativo
                      </Link>
                      <Link href="/admin/inspecciones" onClick={() => setShowUserDropdown(false)} className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container-low text-sm text-primary font-cta uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">biotech</span>
                        Laboratorio Inspección
                      </Link>
                    </>
                  )}

                  <hr className="border-outline-variant my-1" />
                  <button 
                    onClick={() => {
                      setRole("guest");
                      setShowUserDropdown(false);
                    }}
                    className="w-full flex items-center gap-2 text-left px-4 py-3 hover:bg-error-container hover:text-on-error-container text-sm text-error font-cta uppercase tracking-wider transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">logout</span>
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login" className="font-cta text-cta uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">
                Iniciar Sesión
              </Link>
              <Link href="/registro" className="bg-primary text-white font-cta text-cta px-4 py-2 uppercase rounded-sm hover:bg-secondary hover:text-primary transition-colors">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
