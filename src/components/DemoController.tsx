"use client";

import React, { useState } from "react";
import { useMarketplace, UserRole } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";

export const DemoController: React.FC = () => {
  const { currentUser, setRole, resetDatabase, products } = useMarketplace();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  if (!currentUser) return null;

  // Active items count by status to display diagnostic info
  const escrowSummary = products.reduce((acc, p) => {
    if (p.escrowStatus !== "available") {
      acc[p.escrowStatus] = (acc[p.escrowStatus] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const handleRoleChange = (role: UserRole) => {
    setRole(role);
    if (role === "buyer") {
      router.push("/dashboard/comprador");
    } else if (role === "seller") {
      router.push("/dashboard/vendedor");
    } else if (role === "admin") {
      router.push("/admin");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen ? (
        <div className="bg-primary text-white border-2 border-secondary p-5 rounded-lg shadow-2xl max-w-sm w-80 mb-3 animate-fade-in font-body-md">
          <div className="flex justify-between items-center mb-4 border-b border-outline-variant pb-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-fixed">token</span>
              <h3 className="font-headline-sm text-sm uppercase tracking-wider font-bold">Mapeo del MVP</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="material-symbols-outlined hover:text-secondary transition-colors"
            >
              close
            </button>
          </div>

          <div className="mb-4">
            <p className="text-xs text-on-primary-container uppercase tracking-wider mb-1">Usuario Activo</p>
            <div className="flex items-center gap-3 bg-primary-container p-2 border border-outline-variant">
              {currentUser.avatarUrl && (
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover" />
              )}
              <div>
                <p className="text-xs font-bold text-white leading-tight">{currentUser.name}</p>
                <p className="text-[10px] text-on-primary-container truncate">{currentUser.email}</p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-xs text-on-primary-container uppercase tracking-wider mb-2">Cambiar Rol de Simulación</p>
            <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => handleRoleChange("buyer")}
                className={`flex flex-col items-center justify-center py-2 px-1 text-center border text-[11px] font-cta uppercase tracking-wider transition-all ${
                  currentUser.role === "buyer" 
                    ? "bg-secondary text-primary border-secondary font-bold" 
                    : "bg-transparent text-white border-outline-variant hover:border-white"
                }`}
              >
                <span className="material-symbols-outlined text-sm mb-1">shopping_bag</span>
                Comprador
              </button>
              <button 
                onClick={() => handleRoleChange("seller")}
                className={`flex flex-col items-center justify-center py-2 px-1 text-center border text-[11px] font-cta uppercase tracking-wider transition-all ${
                  currentUser.role === "seller" 
                    ? "bg-secondary text-primary border-secondary font-bold" 
                    : "bg-transparent text-white border-outline-variant hover:border-white"
                }`}
              >
                <span className="material-symbols-outlined text-sm mb-1">sell</span>
                Vendedor
              </button>
              <button 
                onClick={() => handleRoleChange("admin")}
                className={`flex flex-col items-center justify-center py-2 px-1 text-center border text-[11px] font-cta uppercase tracking-wider transition-all ${
                  currentUser.role === "admin" 
                    ? "bg-secondary text-primary border-secondary font-bold" 
                    : "bg-transparent text-white border-outline-variant hover:border-white"
                }`}
              >
                <span className="material-symbols-outlined text-sm mb-1">admin_panel_settings</span>
                Inspector
              </button>
            </div>
          </div>

          {Object.keys(escrowSummary).length > 0 && (
            <div className="mb-4 p-2 bg-white/5 border border-white/10 rounded-sm">
              <p className="text-[10px] text-on-primary-container uppercase tracking-wider mb-1 font-bold">Estado del Fideicomiso (Escrow)</p>
              <div className="grid grid-cols-2 gap-1 text-[10px] text-white/80">
                {Object.entries(escrowSummary).map(([status, count]) => (
                  <div key={status} className="flex justify-between border-b border-white/5 pb-0.5">
                    <span className="truncate pr-1">{status}</span>
                    <span className="font-bold text-secondary">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-2 pt-2 border-t border-white/10">
            <button 
              onClick={() => {
                resetDatabase();
                setIsOpen(false);
                router.push("/");
              }}
              className="w-full py-2 bg-error text-white font-cta text-xs uppercase tracking-wider rounded-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">restart_alt</span>
              Reiniciar Base de Datos Mock
            </button>
          </div>
        </div>
      ) : null}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-secondary text-primary font-black px-4 py-4 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-secondary-fixed transition-all hover:scale-105 active:scale-95 gap-2 border border-primary"
      >
        <span className="material-symbols-outlined text-xl animate-spin-slow">settings</span>
        <span className="font-cta text-xs uppercase tracking-widest pr-1 font-bold">Controlador Simulación</span>
      </button>
    </div>
  );
};
