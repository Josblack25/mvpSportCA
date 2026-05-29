"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace, Product, EscrowStatus } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function BuyerDashboard() {
  const { currentUser, products, updateEscrowStatus, createDispute } = useMarketplace();
  const router = useRouter();

  // Guard routing
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "buyer") {
      router.push("/");
    }
  }, [currentUser, router]);

  // Dispute modal states
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeProductId, setDisputeProductId] = useState("");
  const [disputeReason, setDisputeReason] = useState("");
  const [disputeDescription, setDisputeDescription] = useState("");

  if (!currentUser) return null;

  // Filter products bought by the current user
  const myPurchases = products.filter(p => p.buyerId === currentUser.id);

  const handleConfirmReceipt = (productId: string) => {
    if (confirm("¿Estás seguro de confirmar la recepción? Esta acción liberará de inmediato los fondos en custodia del Fideicomiso de Mercado Sport directamente a la cuenta del vendedor.")) {
      updateEscrowStatus(productId, "completed", "Comprador confirmó recepción satisfactoria del equipo.");
    }
  };

  const handleOpenDispute = (productId: string) => {
    setDisputeProductId(productId);
    setShowDisputeModal(true);
  };

  const handleDisputeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeReason || !disputeDescription) return;

    createDispute(disputeProductId, disputeReason, disputeDescription);
    setShowDisputeModal(false);
    setDisputeReason("");
    setDisputeDescription("");
    alert("Disputa iniciada de forma segura. El Fideicomiso está bloqueado. Un Inspector se pondrá en contacto para revisar las pruebas del equipo.");
  };

  // Helper for tracking steps based on escrow status
  const getStepIndex = (status: EscrowStatus): number => {
    switch (status) {
      case "pending_seller_shipment": return 0;
      case "received_at_hq":
      case "under_inspection":
      case "inspection_rejected": return 1;
      case "inspection_approved":
      case "shipped_to_buyer": return 2;
      case "delivered_to_buyer": return 3;
      case "completed": return 4;
      default: return 0;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in font-body-md">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-6 mb-8 gap-4">
          <div>
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest font-bold block mb-1">Portal del Cliente</span>
            <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary uppercase">Mis Compras Protegidas</h1>
          </div>
          <div className="flex items-center gap-3 bg-white border border-outline-variant p-3 rounded-sm">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-bold text-primary font-cta text-sm">
              DR
            </div>
            <div>
              <p className="text-xs font-bold text-primary font-cta uppercase tracking-wider">{currentUser.name}</p>
              <p className="text-[10px] text-on-surface-variant font-label-technical">Perfil Comprador Protegido</p>
            </div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Compras Totales</span>
            <span className="font-display-lg text-2xl font-black text-primary">{myPurchases.length}</span>
          </div>
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Pedidos Activos en Escrow</span>
            <span className="font-display-lg text-2xl font-black text-secondary">
              {myPurchases.filter(p => p.escrowStatus !== "completed" && p.escrowStatus !== "cancelled").length}
            </span>
          </div>
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Garantía Protegida Activa</span>
            <span className="font-display-lg text-xs font-bold text-secondary uppercase bg-primary px-3 py-1.5 rounded-sm inline-block mt-1 font-cta tracking-wider">
              100% Cobertura de Fondos
            </span>
          </div>
        </div>

        {/* Purchases List */}
        {myPurchases.length > 0 ? (
          <div className="space-y-6">
            {myPurchases.map(purchase => {
              const currentStep = getStepIndex(purchase.escrowStatus);
              
              return (
                <div key={purchase.id} className="bg-white border border-outline-variant rounded-sm overflow-hidden shadow-md">
                  {/* Purchase Header */}
                  <div className="bg-surface-container-low border-b border-outline-variant p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <p className="font-label-technical text-[10px] text-on-surface-variant uppercase">ID Compra: <strong className="text-primary font-bold">MS-{purchase.id.substring(5)}</strong></p>
                      <p className="text-xs text-on-surface-variant font-cta uppercase font-bold tracking-wide mt-0.5">Fecha: {new Date(purchase.createdAt).toLocaleDateString("es-MX")}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-label-technical text-xs font-bold uppercase tracking-wider text-primary">Estado:</span>
                      <span className="font-label-technical text-[10px] font-bold uppercase px-3 py-1 bg-primary text-secondary rounded-sm">
                        {purchase.escrowStatus.replace(/_/g, " ")}
                      </span>
                    </div>
                  </div>

                  {/* Purchase Body */}
                  <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Item Details */}
                    <div className="lg:col-span-4 flex gap-4">
                      <div className="w-20 h-20 bg-surface border border-outline-variant rounded-sm p-1 flex-shrink-0 flex items-center justify-center overflow-hidden">
                        <img src={purchase.images[0]} alt={purchase.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-cta text-sm uppercase tracking-wider font-black text-primary leading-snug">{purchase.title}</h4>
                        <p className="text-[10px] text-on-surface-variant uppercase font-label-technical tracking-wide mt-1">Socio: {purchase.sellerName}</p>
                        <p className="font-display-lg text-sm text-primary font-black mt-1">${purchase.price.toLocaleString("es-MX")} MXN</p>
                      </div>
                    </div>

                    {/* Progress Steps Indicator */}
                    <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l lg:border-r border-outline-variant py-4 lg:py-0 lg:px-6">
                      <p className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider mb-4 text-center lg:text-left">Seguimiento de Fideicomiso Físico</p>
                      <div className="flex justify-between relative">
                        {/* Connecting Line */}
                        <div className="absolute top-2.5 left-0 right-0 h-1 bg-surface-container-highest -z-0"></div>
                        <div 
                          className="absolute top-2.5 left-0 h-1 bg-secondary -z-0 transition-all duration-500"
                          style={{ width: `${(currentStep / 4) * 100}%` }}
                        ></div>

                        {[
                          { icon: "local_shipping", label: "Envío Vend." },
                          { icon: "biotech", label: "Inspección MS" },
                          { icon: "local_mall", label: "Envío Compr." },
                          { icon: "sports_score", label: "Recibido" },
                          { icon: "workspace_premium", label: "Completado" }
                        ].map((step, idx) => {
                          const isActive = idx <= currentStep;
                          return (
                            <div key={idx} className="flex flex-col items-center relative z-10">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center border text-xs transition-colors ${
                                isActive 
                                  ? "bg-secondary text-primary border-secondary font-bold" 
                                  : "bg-white text-on-surface-variant border-outline-variant"
                              }`}>
                                <span className="material-symbols-outlined text-xs font-variation-settings-fill">{step.icon}</span>
                              </div>
                              <span className="text-[8px] font-label-technical uppercase tracking-wider text-on-surface-variant mt-2 text-center whitespace-nowrap">
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Panel */}
                    <div className="lg:col-span-3 flex flex-col gap-2 w-full">
                      {purchase.escrowStatus === "pending_seller_shipment" && (
                        <div className="text-center p-3 bg-surface border border-outline-variant rounded-sm text-[10px] text-on-surface-variant leading-relaxed">
                          <span className="material-symbols-outlined text-base mb-1 block">info</span>
                          El vendedor está imprimiendo la guía para enviar el equipo a nuestras oficinas de inspección.
                        </div>
                      )}

                      {purchase.escrowStatus === "received_at_hq" && (
                        <div className="text-center p-3 bg-surface border border-outline-variant rounded-sm text-[10px] text-on-surface-variant leading-relaxed">
                          <span className="material-symbols-outlined text-base mb-1 block">warehouse</span>
                          Equipo recibido físicamente en Mercado Sport. Programando laboratorio técnico.
                        </div>
                      )}

                      {purchase.escrowStatus === "under_inspection" && (
                        <div className="text-center p-3 bg-surface border border-outline-variant rounded-sm text-[10px] text-on-surface-variant leading-relaxed">
                          <span className="material-symbols-outlined text-base mb-1 block animate-pulse">biotech</span>
                          Nuestros técnicos están escaneando la estructura de carbono e historial mecánico del equipo.
                        </div>
                      )}

                      {purchase.escrowStatus === "inspection_approved" && (
                        <div className="text-center p-3 bg-surface border border-outline-variant rounded-sm text-[10px] text-on-surface-variant leading-relaxed">
                          <span className="material-symbols-outlined text-base mb-1 block">check_circle</span>
                          ¡Inspección satisfactoria! Coincide 100% con la ficha técnica. Generando guía de entrega.
                        </div>
                      )}

                      {purchase.escrowStatus === "inspection_rejected" && (
                        <div className="p-3 bg-error-container text-on-error-container border border-error/20 rounded-sm text-[10px]">
                          <span className="material-symbols-outlined text-base mb-1 block text-center">warning</span>
                          <span className="font-bold uppercase tracking-wider block text-center">Diferencias Detectadas</span>
                          <p className="leading-normal mt-1">Notas técnicas: {purchase.inspectionNotes}</p>
                          <p className="leading-normal mt-1 font-bold text-center uppercase">Espera llamada del mediador.</p>
                        </div>
                      )}

                      {purchase.escrowStatus === "shipped_to_buyer" && (
                        <div className="text-center p-3 bg-surface border border-outline-variant rounded-sm text-[10px] text-on-surface-variant leading-relaxed">
                          <span className="material-symbols-outlined text-base mb-1 block">local_shipping</span>
                          En tránsito hacia tu domicilio. Número de rastreo: MS-TRACK-99482.
                        </div>
                      )}

                      {purchase.escrowStatus === "delivered_to_buyer" && (
                        <div className="space-y-2">
                          <div className="bg-secondary-container text-on-secondary-container p-3 border border-secondary text-center rounded-sm text-[10px] leading-relaxed font-cta uppercase font-bold">
                            <span className="material-symbols-outlined text-base mr-1">timer</span>
                            Garantía de 48 horas activa
                          </div>
                          <button
                            onClick={() => handleConfirmReceipt(purchase.id)}
                            className="w-full py-2.5 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-xs uppercase font-bold rounded-sm border border-primary cursor-pointer flex items-center justify-center gap-1"
                          >
                            <span className="material-symbols-outlined text-sm font-variation-settings-fill">verified_user</span>
                            Confirmar y Liberar Fondos
                          </button>
                          <button
                            onClick={() => handleOpenDispute(purchase.id)}
                            className="w-full py-2.5 bg-transparent border border-error text-error hover:bg-error-container transition-all font-cta text-xs uppercase font-bold rounded-sm cursor-pointer flex items-center justify-center gap-1"
                          >
                            <span className="material-symbols-outlined text-sm">report</span>
                            Iniciar Disputa / Diferencia
                          </button>
                        </div>
                      )}

                      {purchase.escrowStatus === "completed" && (
                        <div className="bg-secondary-container text-on-secondary-container border border-secondary p-3 text-center rounded-sm text-[10px]">
                          <span className="material-symbols-outlined text-base mb-1 block font-variation-settings-fill">task_alt</span>
                          <span className="font-bold font-cta uppercase tracking-wider">COMPRA COMPLETADA</span>
                          <p className="leading-normal mt-1">Fondos liberados al vendedor. Garantía cerrada.</p>
                        </div>
                      )}

                      {purchase.escrowStatus === "disputed" && (
                        <div className="bg-error-container text-on-error-container border border-error/20 p-3 text-center rounded-sm text-[10px]">
                          <span className="material-symbols-outlined text-base mb-1 block animate-bounce">warning</span>
                          <span className="font-bold font-cta uppercase tracking-wider">FIDEICOMISO BLOQUEADO</span>
                          <p className="leading-normal mt-1">Disputa abierta por discrepancias. Un Inspector está revisando el caso.</p>
                        </div>
                      )}

                      {purchase.escrowStatus === "cancelled" && (
                        <div className="bg-surface border border-outline-variant p-3 text-center rounded-sm text-[10px] text-on-surface-variant">
                          <span className="material-symbols-outlined text-base mb-1 block">cancel</span>
                          <span className="font-bold font-cta uppercase tracking-wider">COMPRA CANCELADA</span>
                          <p className="leading-normal mt-1">Fondos 100% devueltos a tu cuenta de origen.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-outline-variant rounded-sm">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">shopping_bag</span>
            <h3 className="font-headline-sm text-xl text-primary font-black mb-2 uppercase">Aún no tienes compras</h3>
            <p className="text-on-surface-variant max-w-sm mx-auto mb-6">
              Explora nuestro catálogo elite, selecciona el equipo deportivo premium que necesitas y recíbelo con inspección física certificada.
            </p>
            <Link 
              href="/catalogo"
              className="px-6 py-3 bg-secondary text-primary font-cta text-xs uppercase font-bold hover:bg-secondary-fixed transition-colors border border-primary inline-block"
            >
              Explorar Catálogo Elite
            </Link>
          </div>
        )}
      </main>

      {/* DISPUTE CREATION MODAL */}
      {showDisputeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-outline-variant rounded-sm shadow-2xl max-w-md w-full overflow-hidden animate-fade-in font-body-md">
            <div className="bg-primary text-white p-5 flex justify-between items-center border-b-2 border-error">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-error font-variation-settings-fill">report</span>
                <span className="font-headline-sm text-sm uppercase tracking-wider font-bold">Bloquear Fideicomiso / Disputa</span>
              </div>
              <button 
                onClick={() => setShowDisputeModal(false)}
                className="material-symbols-outlined text-white/70 hover:text-white transition-colors"
              >
                close
              </button>
            </div>

            <form onSubmit={handleDisputeSubmit} className="p-6 space-y-4">
              <p className="text-[10px] text-on-surface-variant leading-relaxed">
                Al abrir una disputa, el depósito de garantía en el <strong>Fideicomiso Mercado Sport</strong> se congela de inmediato, impidiendo retiros bancarios del vendedor. Deberás describir las discrepancias encontradas respecto a la publicación original.
              </p>

              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Razón Principal</label>
                <select
                  required
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary bg-white font-cta uppercase tracking-wider"
                >
                  <option value="">Selecciona una opción...</option>
                  <option value="Diferencias estructurales / Microfisuras">Diferencias estructurales / Microfisuras</option>
                  <option value="Accesorios faltantes">Accesorios faltantes</option>
                  <option value="Estado físico peor al indicado">Estado físico peor al indicado</option>
                  <option value="Funcionamiento mecánico defectuoso">Funcionamiento mecánico defectuoso</option>
                  <option value="Número de serie alterado / Duda procedencia">Número de serie alterado / Duda procedencia</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Descripción de las Pruebas</label>
                <textarea
                  required
                  rows={4}
                  value={disputeDescription}
                  onChange={(e) => setDisputeDescription(e.target.value)}
                  placeholder="Detalla de forma exacta qué diferencias mecánicas o cosméticas encontraste comparado con la descripción..."
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-body-md"
                ></textarea>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowDisputeModal(false)}
                  className="px-4 py-2 border border-outline-variant font-cta text-xs uppercase font-bold rounded-sm hover:bg-surface transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-error text-white font-cta text-xs uppercase font-bold rounded-sm hover:bg-red-700 transition-colors cursor-pointer"
                >
                  Congelar Fondos y Reportar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <DemoController />
    </div>
  );
}
