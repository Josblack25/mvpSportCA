"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace, Product, EscrowStatus } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SellerDashboard() {
  const { currentUser, products, updateEscrowStatus } = useMarketplace();
  const router = useRouter();

  // Active Tab state
  const [activeTab, setActiveTab] = useState<"products" | "sales" | "payouts">("products");

  // Guard routing
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "seller") {
      router.push("/");
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  // Filter products published by the current seller
  const myProducts = products.filter(p => p.sellerId === currentUser.id);

  // Sales (products that have a buyer and are in the transactional pipeline)
  const mySales = myProducts.filter(p => p.escrowStatus !== "available");

  // Payouts (completed sales where funds have been successfully cashed out to CLABE)
  const completedSales = mySales.filter(p => p.escrowStatus === "completed");

  // Handler to simulate seller shipping the item
  const handleShipToOffice = (productId: string) => {
    updateEscrowStatus(productId, "received_at_hq", "El vendedor despachó el equipo técnico. Arribado a oficinas de inspección física.");
    alert("¡Guía de envío generada y despachada! El paquete ha arribado virtualmente a las oficinas centrales de Mercado Sport. Inicia sesión como Inspector/Administrador para realizar la inspección técnica.");
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in font-body-md">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-6 mb-8 gap-4">
          <div>
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest font-bold block mb-1">Portal del Socio</span>
            <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary uppercase">Panel del Vendedor</h1>
          </div>
          <div className="flex gap-4">
            <Link 
              href="/dashboard/vendedor/publicar" 
              className="px-5 py-3 bg-secondary text-primary font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-secondary-fixed transition-all flex items-center gap-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold"
            >
              <span className="material-symbols-outlined text-sm font-bold">add</span>
              Publicar Nuevo Equipo
            </Link>
          </div>
        </div>

        {/* Unverified Alert */}
        {!currentUser.isVerifiedSeller && (
          <div className="bg-error-container text-on-error-container border border-error/20 p-5 mb-8 rounded-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-2xl mt-0.5 animate-bounce">warning</span>
              <div>
                <p className="font-bold text-xs uppercase font-cta tracking-wider">Verificación de Identidad Requerida</p>
                <p className="text-[10px] mt-0.5 max-w-xl">
                  Para poder activar el fideicomiso y recibir transferencias SPEI por tus ventas, debes cargar tu identificación oficial (INE) y tu cuenta CLABE en nuestro portal seguro.
                </p>
              </div>
            </div>
            <Link 
              href="/verificacion"
              className="px-5 py-2.5 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-all whitespace-nowrap"
            >
              Completar Verificación Oficial
            </Link>
          </div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Mis Publicaciones</span>
            <span className="font-display-lg text-2xl font-black text-primary">{myProducts.length}</span>
          </div>
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Ventas en Custodia</span>
            <span className="font-display-lg text-2xl font-black text-secondary">
              {mySales.filter(p => p.escrowStatus !== "completed" && p.escrowStatus !== "cancelled").length}
            </span>
          </div>
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Ingresos Liberados</span>
            <span className="font-display-lg text-2xl font-black text-primary">
              ${completedSales.reduce((sum, p) => sum + p.price * 0.9, 0).toLocaleString("es-MX")} MXN
            </span>
          </div>
          <div className="bg-white border border-outline-variant p-5 rounded-sm">
            <span className="font-label-technical text-on-surface-variant text-[10px] uppercase font-bold tracking-wider block mb-1">Mi Reputación</span>
            <div className="flex items-center gap-1 mt-1 text-yellow-500 font-bold">
              <span className="material-symbols-outlined text-sm font-variation-settings-fill">star</span>
              <span className="text-sm font-label-technical text-primary font-bold">{currentUser.reputation || "4.9"} / 5.0</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-outline-variant mb-6">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "products" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Mis Productos ({myProducts.filter(p => p.escrowStatus === "available").length})
          </button>
          <button
            onClick={() => setActiveTab("sales")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "sales" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Mis Ventas en Fideicomiso ({mySales.filter(p => p.escrowStatus !== "completed" && p.escrowStatus !== "cancelled").length})
          </button>
          <button
            onClick={() => setActiveTab("payouts")}
            className={`px-6 py-3 font-cta text-xs uppercase tracking-widest font-black transition-all ${
              activeTab === "payouts" ? "text-primary border-b-2 border-secondary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Bitácora de Retiros ({completedSales.length})
          </button>
        </div>

        {/* Tab 1: Products */}
        {activeTab === "products" && (
          <div>
            {myProducts.filter(p => p.escrowStatus === "available").length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {myProducts.filter(p => p.escrowStatus === "available").map(product => (
                  <div key={product.id} className="bg-white border border-outline-variant p-4 rounded-sm flex flex-col justify-between">
                    <div>
                      <div className="aspect-square bg-surface border border-outline-variant mb-4 overflow-hidden relative rounded-sm">
                        <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 right-2 bg-black/60 text-white font-label-technical text-[9px] px-2 py-0.5 rounded-sm">
                          {product.category}
                        </span>
                      </div>
                      <h4 className="font-cta text-sm uppercase tracking-wider font-black text-primary truncate">{product.title}</h4>
                      <p className="font-display-lg text-sm text-primary font-black mt-1">${product.price.toLocaleString("es-MX")} MXN</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-outline-variant flex justify-between items-center text-xs">
                      <span className="font-label-technical text-[10px] text-on-surface-variant uppercase font-bold">Estado: {product.status}</span>
                      <Link 
                        href={`/producto/${product.id}`}
                        className="text-secondary font-cta uppercase text-[11px] font-bold hover:text-secondary-fixed"
                      >
                        Ver Publicación
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white border border-outline-variant rounded-sm">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">inventory_2</span>
                <p className="font-bold text-sm text-primary uppercase">No tienes publicaciones activas</p>
                <Link href="/dashboard/vendedor/publicar" className="mt-4 px-6 py-2 bg-primary text-white font-cta text-xs uppercase font-bold hover:bg-secondary hover:text-primary transition-colors border border-primary inline-block">
                  Publicar mi Primer Equipo
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Sales */}
        {activeTab === "sales" && (
          <div className="space-y-6">
            {mySales.filter(p => p.escrowStatus !== "completed" && p.escrowStatus !== "cancelled").length > 0 ? (
              mySales.filter(p => p.escrowStatus !== "completed" && p.escrowStatus !== "cancelled").map(sale => (
                <div key={sale.id} className="bg-white border border-outline-variant rounded-sm overflow-hidden p-6 shadow-sm">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-outline-variant pb-4 mb-4 gap-4">
                    <div>
                      <h4 className="font-cta text-sm uppercase tracking-wider font-black text-primary">{sale.title}</h4>
                      <p className="font-label-technical text-[9px] text-on-surface-variant uppercase mt-1">ID Publicación: MS-{sale.id.substring(5)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-cta uppercase tracking-wider text-on-surface-variant">Estado Escrow:</span>
                      <span className="font-label-technical text-[10px] font-bold uppercase bg-primary text-secondary px-2.5 py-0.5 rounded-sm">
                        {sale.escrowStatus.replace(/_/g, " ")}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-3 font-display-lg text-lg text-primary font-black">
                      ${sale.price.toLocaleString("es-MX")} MXN
                      <span className="block text-[9px] font-label-technical text-on-surface-variant uppercase mt-1 font-bold">Comisión 10% Retenida</span>
                    </div>

                    <div className="md:col-span-6 bg-surface p-4 border border-outline-variant text-[11px] text-on-surface-variant leading-relaxed rounded-sm">
                      {sale.escrowStatus === "pending_seller_shipment" && (
                        <div>
                          <span className="font-bold text-primary block uppercase tracking-wider mb-1 font-cta text-[10px]">Guía de Despacho Autorizada</span>
                          Por favor imprime la etiqueta provista e ingresa el paquete en la sucursal de correo más cercana. Debes enviarlo a nuestras oficinas de inspección física.
                        </div>
                      )}
                      {sale.escrowStatus === "received_at_hq" && (
                        <div>
                          <span className="font-bold text-primary block uppercase tracking-wider mb-1 font-cta text-[10px]">Paquete Recibido en Laboratorio</span>
                          El equipo ya se encuentra en nuestro almacén principal. El inspector técnico lo evaluará dentro de las próximas 24 horas hábiles.
                        </div>
                      )}
                      {sale.escrowStatus === "under_inspection" && (
                        <div>
                          <span className="font-bold text-primary block uppercase tracking-wider mb-1 font-cta text-[10px]">Inspección Estructural 3D Activa</span>
                          Se están realizando pruebas de fatiga de materiales y validación de componentes según las fotografías y bitácora técnica de tu publicación.
                        </div>
                      )}
                      {sale.escrowStatus === "inspection_approved" && (
                        <div>
                          <span className="font-bold text-primary block uppercase tracking-wider mb-1 font-cta text-[10px]">Inspección Aprobada</span>
                          El equipo pasó 100% de los puntos de control y ha sido re-empacado con sello de garantía Mercado Sport para envío al comprador.
                        </div>
                      )}
                      {sale.escrowStatus === "delivered_to_buyer" && (
                        <div>
                          <span className="font-bold text-secondary block uppercase tracking-wider mb-1 font-cta text-[10px]">Entregado - Periodo de Protección Comprador</span>
                          El comprador recibió el equipo. El periodo reglamentario de 48 horas de protección y pruebas está activo. Al expirar, tus fondos serán liberados automáticamente a tu cuenta CLABE.
                        </div>
                      )}
                      {sale.escrowStatus === "disputed" && (
                        <div className="text-error font-bold">
                          <span className="block uppercase tracking-wider mb-1 font-cta text-[10px]">Disputa Activa</span>
                          El comprador ha detectado discrepancias mecánicas o cosméticas. El fideicomiso está congelado por mediación administrativa. Un inspector se pondrá en contacto.
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-3 flex justify-end w-full">
                      {sale.escrowStatus === "pending_seller_shipment" && (
                        <button
                          onClick={() => handleShipToOffice(sale.id)}
                          className="w-full md:w-auto px-5 py-3 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-xs uppercase font-bold rounded-sm border border-primary cursor-pointer flex items-center justify-center gap-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                        >
                          <span className="material-symbols-outlined text-sm font-bold">local_shipping</span>
                          Imprimir Guía y Enviar
                        </button>
                      )}
                      {sale.escrowStatus !== "pending_seller_shipment" && (
                        <span className="text-[10px] font-label-technical text-on-surface-variant uppercase font-bold bg-surface-container px-3 py-2 border border-outline-variant text-center block w-full">
                          Flujo Gestionado por Mercado Sport
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white border border-outline-variant rounded-sm">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">sell</span>
                <p className="font-bold text-sm text-primary uppercase">No tienes ventas en curso</p>
                <p className="text-[10px] text-on-surface-variant max-w-sm mx-auto mt-1 leading-normal">Tus ventas aparecerán aquí cuando un comprador adquiera uno de tus equipos deportivos premium.</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Payouts */}
        {activeTab === "payouts" && (
          <div className="space-y-4">
            {completedSales.length > 0 ? (
              <div className="bg-white border border-outline-variant rounded-sm overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant font-cta text-[10px] uppercase tracking-wider text-primary font-bold">
                      <th className="p-4">ID Retiro</th>
                      <th className="p-4">Producto Vendido</th>
                      <th className="p-4">Monto Vendido</th>
                      <th className="p-4">Monto Neto Recibido</th>
                      <th className="p-4">Cuenta Destino CLABE</th>
                      <th className="p-4">Estado SPEI</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-label-technical text-on-surface-variant">
                    {completedSales.map(sale => (
                      <tr key={sale.id} className="border-b border-outline-variant hover:bg-surface transition-colors">
                        <td className="p-4 font-bold text-primary">SPEI-{sale.id.substring(5)}</td>
                        <td className="p-4 font-cta text-xs uppercase text-primary font-bold">{sale.title}</td>
                        <td className="p-4 font-bold">${sale.price.toLocaleString("es-MX")} MXN</td>
                        <td className="p-4 font-bold text-secondary">${(sale.price * 0.9).toLocaleString("es-MX")} MXN</td>
                        <td className="p-4 truncate max-w-[150px]">{currentUser.bankAccount?.clabe || "012180012345678901"}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-secondary-fixed text-on-secondary-fixed font-bold uppercase rounded-sm text-[9px]">
                            LIQUIDADO (ÉXITO)
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 bg-white border border-outline-variant rounded-sm">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">payments</span>
                <p className="font-bold text-sm text-primary uppercase">No tienes retiros completados</p>
                <p className="text-[10px] text-on-surface-variant max-w-sm mx-auto mt-1 leading-normal">Tus retiros se concilian de inmediato tras la liberación de fondos de tus compradores.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
