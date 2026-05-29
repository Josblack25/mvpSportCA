"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace, Product } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function TechnicalInspectionLab() {
  const { currentUser, products, updateEscrowStatus } = useMarketplace();
  const router = useRouter();

  // Selected product for active lab review
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Inspector checklist states
  const [chkSerial, setChkSerial] = useState(false);
  const [chkStructural, setChkStructural] = useState(false);
  const [chkAuthentic, setChkAuthentic] = useState(false);
  const [chkAccessories, setChkAccessories] = useState(false);
  const [chkMechanical, setChkMechanical] = useState(false);

  // Notes and renegotiation states
  const [notes, setNotes] = useState("");
  const [mismatchPrice, setMismatchPrice] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Guard routing
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "admin") {
      router.push("/");
    }
  }, [currentUser, router]);

  // Load the first item waiting for inspection by default if available
  useEffect(() => {
    const pending = products.find(p => p.escrowStatus === "received_at_hq" || p.escrowStatus === "under_inspection");
    if (pending && !selectedProduct) {
      setSelectedProduct(pending);
      // Reset checklist
      setChkSerial(false);
      setChkStructural(false);
      setChkAuthentic(false);
      setChkAccessories(false);
      setChkMechanical(false);
      setNotes("");
      setMismatchPrice(pending.price);
    }
  }, [products, selectedProduct]);

  if (!currentUser) return null;

  // Filter products in inspection queue
  const queue = products.filter(p => p.escrowStatus === "received_at_hq" || p.escrowStatus === "under_inspection");

  const selectProductForLab = (product: Product) => {
    setSelectedProduct(product);
    setChkSerial(false);
    setChkStructural(false);
    setChkAuthentic(false);
    setChkAccessories(false);
    setChkMechanical(false);
    setNotes("");
    setMismatchPrice(product.price);
  };

  const handleApproveInspection = () => {
    if (!chkSerial || !chkStructural || !chkAuthentic || !chkAccessories || !chkMechanical) {
      alert("Debes realizar y tildar todos los puntos de la inspección técnica antes de autorizar el envío.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      if (selectedProduct) {
        updateEscrowStatus(
          selectedProduct.id, 
          "delivered_to_buyer", 
          "Inspección física 100% aprobada. Coincide plenamente con la publicación. Entregado al comprador y periodo de protección de 48 horas iniciado."
        );
        alert("¡Inspección aprobada! El equipo deportivo ha sido re-empacado y despachado de forma segura al comprador (transición en simulación directa a entregado, activando las 48 horas de protección).");
        setSelectedProduct(null);
      }
      setIsSubmitting(false);
    }, 1500);
  };

  const handleRejectInspection = () => {
    if (!notes) {
      alert("Por favor detalla en las notas del inspector cuáles son las discrepancias o microfisuras detectadas.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      if (selectedProduct) {
        updateEscrowStatus(
          selectedProduct.id, 
          "inspection_rejected", 
          notes,
          mismatchPrice
        );
        alert(`Inspección rechazada. Registro de discrepancia notificado de inmediato al comprador. Propuesta de precio de renegociación establecida en $${mismatchPrice.toLocaleString("es-MX")} MXN.`);
        setSelectedProduct(null);
      }
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in font-body-md">
        
        {/* Lab Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-6 mb-8 gap-4">
          <div>
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest font-bold block mb-1">Módulo de Seguridad Física</span>
            <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary uppercase">Laboratorio de Inspección</h1>
          </div>
          <Link 
            href="/admin" 
            className="px-5 py-2.5 bg-primary text-white font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
            Volver a Control General
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Queue Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <h3 className="font-cta text-xs uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-3 mb-2 flex items-center justify-between">
              <span>Cola de Inspección Física</span>
              <span className="bg-secondary text-primary font-label-technical text-[10px] px-2 py-0.5 font-bold uppercase rounded-sm">
                {queue.length} en fila
              </span>
            </h3>

            {queue.length > 0 ? (
              <div className="space-y-3">
                {queue.map(item => (
                  <button
                    key={item.id}
                    onClick={() => selectProductForLab(item)}
                    className={`w-full text-left p-4 border rounded-sm transition-all flex gap-3 items-center bg-white ${
                      selectedProduct?.id === item.id 
                        ? "border-secondary ring-2 ring-secondary/20 shadow-md" 
                        : "border-outline-variant hover:border-primary"
                    }`}
                  >
                    <div className="w-12 h-12 bg-surface border border-outline-variant rounded-sm overflow-hidden p-1 flex-shrink-0 flex items-center justify-center">
                      <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="truncate">
                      <h4 className="font-cta text-xs uppercase tracking-wider font-black text-primary truncate">{item.title}</h4>
                      <span className="inline-block mt-1 font-label-technical text-[8px] bg-secondary-fixed text-on-secondary-fixed font-bold uppercase px-1.5 py-0.5 rounded-sm">
                        {item.escrowStatus.replace(/_/g, " ")}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white border border-outline-variant rounded-sm p-4">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">check_circle</span>
                <p className="font-bold text-xs text-primary uppercase">Fila de espera vacía</p>
                <p className="text-[9px] text-on-surface-variant mt-1 leading-normal">Todos los paquetes deportivos han sido inspeccionados, despachados o están disponibles en catálogo.</p>
              </div>
            )}
          </aside>

          {/* Active Lab workbench */}
          <section className="lg:col-span-8">
            {selectedProduct ? (
              <div className="bg-white border border-outline-variant rounded-sm shadow-xl p-6 md:p-8 space-y-6">
                
                {/* Workbench Header */}
                <div className="border-b border-outline-variant pb-4">
                  <span className="font-label-technical text-secondary text-[10px] uppercase font-bold tracking-wider block mb-1">Mesa de Diagnóstico Activo</span>
                  <h2 className="font-headline-sm text-lg md:text-xl font-black text-primary uppercase leading-snug">{selectedProduct.title}</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-label-technical text-[10px] text-on-surface-variant uppercase mt-3">
                    <div>
                      <span>Socio Vendedor:</span>
                      <strong className="text-primary block mt-0.5">{selectedProduct.sellerName}</strong>
                    </div>
                    <div>
                      <span>Número de Serie:</span>
                      <strong className="text-primary block mt-0.5 font-bold font-label-technical">{selectedProduct.serialNumber}</strong>
                    </div>
                    <div>
                      <span>Estado Declarado:</span>
                      <strong className="text-secondary block mt-0.5 font-bold">{selectedProduct.status}</strong>
                    </div>
                    <div>
                      <span>Precio Escrow:</span>
                      <strong className="text-primary block mt-0.5 font-bold">${selectedProduct.price.toLocaleString("es-MX")} MXN</strong>
                    </div>
                  </div>
                </div>

                {/* Technical Lab Checklist */}
                <div>
                  <h3 className="font-cta text-xs uppercase tracking-wider font-black text-primary mb-3">Puntos de Control Físicos y Estructurales</h3>
                  <div className="space-y-3 bg-surface p-4 border border-outline-variant rounded-sm">
                    
                    <label className="flex items-start gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px] leading-relaxed select-none">
                      <input
                        type="checkbox"
                        checked={chkSerial}
                        onChange={(e) => setChkSerial(e.target.checked)}
                        className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                      />
                      <div>
                        <span className="font-bold text-primary">Validar Número de Serie Grabado Físico</span>
                        <p className="text-[9px] text-on-surface-variant lowercase leading-normal mt-0.5">El serial físico troquelado coincide plenamente con la factura/declaración.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px] leading-relaxed select-none border-t border-outline-variant/60 pt-3">
                      <input
                        type="checkbox"
                        checked={chkStructural}
                        onChange={(e) => setChkStructural(e.target.checked)}
                        className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                      />
                      <div>
                        <span className="font-bold text-primary">Inspección Estructural por Fatiga o Microfisuras</span>
                        <p className="text-[9px] text-on-surface-variant lowercase leading-normal mt-0.5">Escaneo de fatiga de materiales y microfisuras estructurales en el carbono/metal aprobados sin deformaciones.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px] leading-relaxed select-none border-t border-outline-variant/60 pt-3">
                      <input
                        type="checkbox"
                        checked={chkAuthentic}
                        onChange={(e) => setChkAuthentic(e.target.checked)}
                        className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                      />
                      <div>
                        <span className="font-bold text-primary">Autenticidad de Logotipos, Marca y Pintura</span>
                        <p className="text-[9px] text-on-surface-variant lowercase leading-normal mt-0.5">Calcas, logotipos de fábrica y pintura 100% auténticos. Se descarta réplica o procedencia apócrifa.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px] leading-relaxed select-none border-t border-outline-variant/60 pt-3">
                      <input
                        type="checkbox"
                        checked={chkAccessories}
                        onChange={(e) => setChkAccessories(e.target.checked)}
                        className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                      />
                      <div>
                        <span className="font-bold text-primary">Cotejo de Accesorios Completos y Caja</span>
                        <p className="text-[9px] text-on-surface-variant lowercase leading-normal mt-0.5">Los accesorios declarados (cargadores, fundas, soportes) se encuentran dentro del paquete.</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 text-xs text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px] leading-relaxed select-none border-t border-outline-variant/60 pt-3">
                      <input
                        type="checkbox"
                        checked={chkMechanical}
                        onChange={(e) => setChkMechanical(e.target.checked)}
                        className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                      />
                      <div>
                        <span className="font-bold text-primary">Funcionamiento Mecánico, Rodamientos e Hidráulica</span>
                        <p className="text-[9px] text-on-surface-variant lowercase leading-normal mt-0.5">Suspensiones, cables, rodamientos y componentes mecánicos operan con suavidad reglamentaria.</p>
                      </div>
                    </label>

                  </div>
                </div>

                {/* Notes and renegotiation input */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Notas Técnicas del Inspector</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Detalla de forma técnica las mediciones de desgaste encontradas o describe fisuras cosméticas que requieran renegociación..."
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-body-md"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Precio Sugerido en caso de Desgaste (Renegociación Escrow)</label>
                    <input
                      type="number"
                      value={mismatchPrice}
                      onChange={(e) => setMismatchPrice(Number(e.target.value))}
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-label-technical font-bold text-primary"
                    />
                  </div>
                </div>

                {/* Control Action Buttons */}
                <div className="border-t border-outline-variant pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={handleRejectInspection}
                    disabled={isSubmitting}
                    className="py-3.5 border border-error text-error hover:bg-error-container transition-all font-cta text-xs uppercase font-bold rounded-sm flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined text-base">warning</span>
                    Rechazar / Declarar Desgaste Mismatch
                  </button>
                  <button
                    onClick={handleApproveInspection}
                    disabled={isSubmitting}
                    className="py-3.5 bg-secondary text-primary hover:bg-secondary-fixed transition-all font-cta text-xs uppercase font-black rounded-sm flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 border border-primary shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <span className="material-symbols-outlined text-base font-bold">check_circle</span>
                    Aprobar Inspección y Despachar al Comprador
                  </button>
                </div>

              </div>
            ) : (
              <div className="bg-white border border-outline-variant rounded-sm shadow-xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 animate-pulse">biotech</span>
                <h3 className="font-headline-sm text-xl text-primary font-black uppercase">Mesa de Diagnóstico Despejada</h3>
                <p className="text-on-surface-variant max-w-sm mx-auto mt-2 leading-relaxed text-xs">
                  Selecciona un equipo deportivo premium en custodia de la fila de espera izquierda para arrancar el laboratorio de escaneo físico.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
