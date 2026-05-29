"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace, User } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminDashboard() {
  const { 
    currentUser, 
    users, 
    verificationData, 
    approveSellerVerification, 
    disputes, 
    resolveDispute 
  } = useMarketplace();
  const router = useRouter();

  // Active Admin Sub-tab
  const [activeTab, setActiveTab] = useState<"users" | "verifications" | "disputes" | "settings">("verifications");

  // Global settings state
  const [commissionRate, setCommissionRate] = useState(10);

  // Guard routing
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "admin") {
      router.push("/");
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  const handleApproveSeller = (userId: string) => {
    approveSellerVerification(userId);
    alert("¡Identidad verificada exitosamente! El socio vendedor ha sido notificado y su insignia de confianza está activa.");
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in font-body-md">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-6 mb-8 gap-4">
          <div>
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest font-bold block mb-1">Módulo Administrativo</span>
            <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary uppercase">Panel de Control General</h1>
          </div>
          <div className="flex gap-4">
            <Link 
              href="/admin/inspecciones" 
              className="px-5 py-3 bg-secondary text-primary font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-secondary-fixed transition-all flex items-center gap-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              <span className="material-symbols-outlined text-sm font-bold animate-pulse">biotech</span>
              Laboratorio de Inspección Física
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-outline-variant mb-6 overflow-x-auto whitespace-nowrap">
          <button
            onClick={() => setActiveTab("verifications")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "verifications" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Verificación de Vendedores ({verificationData.status === "pending" ? 1 : 0})
          </button>
          <button
            onClick={() => setActiveTab("disputes")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "disputes" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Resolución de Disputas ({disputes.filter(d => d.status === "open").length})
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "users" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Administración de Usuarios ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "settings" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Configuración de Comisiones
          </button>
        </div>

        {/* Tab 1: Verifications */}
        {activeTab === "verifications" && (
          <div className="space-y-6 animate-fade-in">
            {verificationData.status === "pending" ? (
              <div className="bg-white border border-outline-variant rounded-sm p-6 shadow-md">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-4 mb-4 gap-4">
                  <div>
                    <h3 className="font-cta text-sm uppercase tracking-wider font-black text-primary">Solicitud de: Sofía Martínez (Socia Vendedora)</h3>
                    <p className="text-[10px] text-on-surface-variant font-label-technical uppercase mt-1">Celular: {verificationData.phoneNumber} | Correo: vendedor@mercadosport.com</p>
                  </div>
                  <span className="px-2.5 py-1 bg-yellow-500 text-primary font-bold uppercase rounded-sm text-[9px] font-label-technical">
                    PENDIENTE REVISIÓN DOCUMENTAL
                  </span>
                </div>

                {/* Submited info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="border border-outline-variant p-4 bg-surface rounded-sm flex flex-col justify-between">
                    <div>
                      <span className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider block mb-1">Identificación Frente (INE)</span>
                      <p className="text-[9px] text-on-surface-variant mb-4 leading-normal">Cargada satisfactoriamente en formato de imagen .jpg</p>
                    </div>
                    <button className="w-full py-2 bg-primary text-white font-cta text-[10px] uppercase font-bold hover:bg-secondary hover:text-primary transition-colors">Ver Documento</button>
                  </div>
                  <div className="border border-outline-variant p-4 bg-surface rounded-sm flex flex-col justify-between">
                    <div>
                      <span className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider block mb-1">Identificación Reverso (INE)</span>
                      <p className="text-[9px] text-on-surface-variant mb-4 leading-normal">Cargada satisfactoriamente en formato de imagen .jpg</p>
                    </div>
                    <button className="w-full py-2 bg-primary text-white font-cta text-[10px] uppercase font-bold hover:bg-secondary hover:text-primary transition-colors">Ver Documento</button>
                  </div>
                  <div className="border border-outline-variant p-4 bg-surface rounded-sm flex flex-col justify-between">
                    <div>
                      <span className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider block mb-1">Selfie con ID Facciones</span>
                      <p className="text-[9px] text-on-surface-variant mb-4 leading-normal">Cotejo biométrico del rostro sosteniendo identificación física.</p>
                    </div>
                    <button className="w-full py-2 bg-primary text-white font-cta text-[10px] uppercase font-bold hover:bg-secondary hover:text-primary transition-colors">Ver Documento</button>
                  </div>
                </div>

                <div className="bg-surface border border-outline-variant p-4 rounded-sm mb-6">
                  <span className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider block mb-2">Información Bancaria SPEI</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-label-technical text-xs text-on-surface-variant">
                    <div>
                      <span className="font-cta text-[10px] uppercase text-on-surface-variant block">Banco Destino:</span>
                      <strong className="text-primary">{verificationData.bankName}</strong>
                    </div>
                    <div>
                      <span className="font-cta text-[10px] uppercase text-on-surface-variant block">Cuenta CLABE (18 dígitos):</span>
                      <strong className="text-primary font-bold">{verificationData.clabe}</strong>
                    </div>
                    <div>
                      <span className="font-cta text-[10px] uppercase text-on-surface-variant block">Titular Conciliado:</span>
                      <strong className="text-primary">{verificationData.holderName}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => handleApproveSeller("user-seller")}
                    className="px-6 py-3 bg-secondary text-primary font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-secondary-fixed transition-all flex items-center gap-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
                    Aprobar Verificación e Identidad
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-white border border-outline-variant rounded-sm">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">verified_user</span>
                <p className="font-bold text-sm text-primary uppercase">No hay solicitudes de verificación pendientes</p>
                <p className="text-[10px] text-on-surface-variant mt-1">Los nuevos vendedores registrados aparecerán aquí al cargar sus expedientes documentales.</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Disputes */}
        {activeTab === "disputes" && (
          <div className="space-y-6 animate-fade-in">
            {disputes.filter(d => d.status === "open").length > 0 ? (
              disputes.filter(d => d.status === "open").map(dispute => (
                <div key={dispute.id} className="bg-white border border-outline-variant rounded-sm p-6 shadow-md">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-4 mb-4 gap-4">
                    <div>
                      <h3 className="font-cta text-sm uppercase tracking-wider font-black text-primary">Disputa Activa: {dispute.productTitle}</h3>
                      <p className="text-[10px] text-on-surface-variant font-label-technical uppercase mt-1">
                        Comprador: {dispute.buyerName} | Vendedor: {dispute.sellerId === "user-seller" ? "Sofía Martínez" : dispute.sellerId}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 bg-error-container text-on-error-container font-bold uppercase rounded-sm text-[9px] font-label-technical">
                      FIDEICOMISO CONGELADO / DISPUTA ABIERTA
                    </span>
                  </div>

                  <div className="bg-surface border border-outline-variant p-4 rounded-sm mb-6 space-y-3 text-xs text-on-surface-variant">
                    <div>
                      <span className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider block">Motivo Declarado por el Comprador</span>
                      <p className="font-bold text-primary mt-1 text-sm">{dispute.reason}</p>
                    </div>
                    <div>
                      <span className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider block">Detalles del Reporte Técnico</span>
                      <p className="leading-relaxed mt-1 whitespace-pre-line">{dispute.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-3 justify-end">
                    <button
                      onClick={() => {
                        resolveDispute(dispute.id, "refund");
                        alert("Disputa resuelta. Fondos reembolsados al 100% en la cuenta del comprador.");
                      }}
                      className="px-5 py-3 bg-primary text-white font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-black transition-colors flex items-center justify-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">replay</span>
                      Reembolsar Comprador (100% Fondos)
                    </button>
                    <button
                      onClick={() => {
                        resolveDispute(dispute.id, "release");
                        alert("Disputa resuelta. Depósito liberado al 100% en la cuenta del vendedor.");
                      }}
                      className="px-5 py-3 bg-secondary text-primary font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-secondary-fixed transition-colors flex items-center justify-center gap-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">payments</span>
                      Liberar Fondos Vendedor (SPEI Retiro)
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white border border-outline-variant rounded-sm">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">gpp_maybe</span>
                <p className="font-bold text-sm text-primary uppercase">No hay disputas abiertas</p>
                <p className="text-[10px] text-on-surface-variant mt-1 font-cta uppercase tracking-wider">El fideicomiso de transacciones está operando con total normalidad.</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Users */}
        {activeTab === "users" && (
          <div className="bg-white border border-outline-variant rounded-sm overflow-hidden shadow-sm animate-fade-in">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant font-cta text-[10px] uppercase tracking-wider text-primary font-bold">
                  <th className="p-4">Nombre Usuario</th>
                  <th className="p-4">Correo Electrónico</th>
                  <th className="p-4">Rol Operativo</th>
                  <th className="p-4">Socio Verificado</th>
                  <th className="p-4">Calificación</th>
                </tr>
              </thead>
              <tbody className="text-xs font-label-technical text-on-surface-variant">
                {users.map(user => (
                  <tr key={user.id} className="border-b border-outline-variant hover:bg-surface transition-colors">
                    <td className="p-4 font-bold text-primary uppercase font-cta text-xs">{user.name}</td>
                    <td className="p-4">{user.email}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 bg-primary text-white text-[9px] uppercase font-bold rounded-sm">
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      {user.isVerifiedSeller ? (
                        <span className="text-secondary font-bold flex items-center gap-1 font-cta uppercase text-[10px]">
                          <span className="material-symbols-outlined text-sm font-variation-settings-fill">verified</span>
                          VERIFICADO
                        </span>
                      ) : (
                        <span className="text-on-surface-variant">No</span>
                      )}
                    </td>
                    <td className="p-4 text-yellow-500 font-bold">{user.reputation || "4.9"} ★</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 4: Settings */}
        {activeTab === "settings" && (
          <div className="max-w-md bg-white border border-outline-variant p-6 rounded-sm shadow-md animate-fade-in">
            <h3 className="font-cta text-sm uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
              Configuración de Comisiones Escrow
            </h3>
            <p className="text-[10px] text-on-surface-variant leading-relaxed mb-6">
              Ajusta el porcentaje de comisión que retiene automáticamente el fideicomiso de Mercado Sport de cada venta exitosa para cubrir guías de envío, laboratorios de inspección estructural 3D y seguros de tránsito.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Comisión del Fideicomiso (%)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={commissionRate}
                    onChange={(e) => setCommissionRate(Number(e.target.value))}
                    className="flex-grow border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-label-technical font-bold text-primary text-center"
                  />
                  <button
                    onClick={() => alert(`Comisión global configurada con éxito en ${commissionRate}%`)}
                    className="px-5 py-3 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
