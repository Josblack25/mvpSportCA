"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function Home() {
  const { products } = useMarketplace();

  // Get active products for the front page (limit to 4)
  const featuredProducts = products.filter(p => p.escrowStatus === "available").slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative w-full h-[650px] md:h-[750px] bg-primary-container overflow-hidden flex items-center">
          <div className="absolute inset-0 opacity-80">
            <img 
              className="w-full h-full object-cover"
              alt="High-performance road bicycle positioned in a minimalist, high-contrast studio setting."
              src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1600&auto=format&fit=crop&q=80" 
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          <div className="relative w-full max-w-container-max mx-auto px-4 md:px-margin-desktop z-10">
            <div className="max-w-2xl">
              <span className="font-label-technical text-label-technical text-secondary-fixed mb-4 block uppercase tracking-[0.2em] font-bold">
                Rendimiento Certificado
              </span>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-8 leading-tight font-black uppercase">
                ELITE GEAR, CERTIFIED PERFORMANCE
              </h1>
              <p className="text-white/80 text-base md:text-lg mb-8 max-w-lg">
                Compre y venda equipo deportivo premium usado con absoluta tranquilidad. Cada artículo pasa por una rigurosa inspección física y técnica en nuestros laboratorios antes del envío.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/catalogo"
                  className="bg-secondary text-primary font-cta text-cta px-10 py-5 uppercase rounded-lg hover:bg-secondary-fixed transition-all active:scale-95 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold"
                >
                  Explorar Catálogo
                </Link>
                <Link
                  href="/dashboard/vendedor/publicar"
                  className="border border-white text-white font-cta text-cta px-10 py-5 uppercase rounded-lg hover:bg-white/10 transition-all active:scale-95 text-center font-bold"
                >
                  Vender Equipo
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <div className="bg-primary py-8 border-b border-outline-variant">
          <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop flex flex-col md:flex-row justify-around items-center gap-8 md:gap-4">
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl font-variation-settings-fill">verified</span>
              <span className="font-label-technical text-label-technical text-white uppercase tracking-widest text-xs font-semibold">120+ PUNTOS DE CONTROL</span>
            </div>
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl font-variation-settings-fill">workspace_premium</span>
              <span className="font-label-technical text-label-technical text-white uppercase tracking-widest text-xs font-semibold">100% AUTENTICIDAD</span>
            </div>
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl font-variation-settings-fill">shield_with_heart</span>
              <span className="font-label-technical text-label-technical text-white uppercase tracking-widest text-xs font-semibold">GARANTÍA DE 48 HORAS</span>
            </div>
          </div>
        </div>

        {/* Value Proposition Section */}
        <section className="py-16 md:py-24 bg-surface">
          <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
            <div className="text-center mb-16">
              <h2 className="font-headline-md text-headline-md text-primary mb-4 font-black">INGENIERÍA DE CONFIANZA</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">
                Nuestro proceso de inspección física garantiza que cada pieza de equipo cumpla con los estándares más exigentes del deporte profesional antes de ser liberada.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-surface-container-lowest p-8 border border-outline-variant relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 font-display-lg text-[120px] text-surface opacity-5 pointer-events-none">01</div>
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">lock</span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-bold">Compra Protegida (Escrow)</h3>
                <p className="text-on-surface-variant font-body-md">
                  Tus fondos se retienen de forma segura en custodia. El vendedor solo recibe el pago una vez que confirmas que el equipo está impecable.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-8 border border-outline-variant relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 font-display-lg text-[120px] text-surface opacity-5 pointer-events-none">02</div>
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">biotech</span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-bold">Inspección Física 3D</h3>
                <p className="text-on-surface-variant font-body-md">
                  Nuestros técnicos expertos revisan número de serie, microfisuras estructurales y funcionamiento mecánico de cada producto recibido.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-8 border border-outline-variant relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 font-display-lg text-[120px] text-surface opacity-5 pointer-events-none">03</div>
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">local_shipping</span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-bold">Logística Asegurada</h3>
                <p className="text-on-surface-variant font-body-md">
                  Mercado Sport genera guías de envío aseguradas. Si algo le pasa al equipo en tránsito hacia nosotros o hacia ti, estás 100% protegido.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16 bg-surface-container-low">
          <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
            <div className="flex justify-between items-end mb-12">
              <h2 className="font-headline-md text-headline-md text-primary font-black uppercase">Categorías Elite</h2>
              <Link 
                href="/catalogo" 
                className="font-cta text-cta text-secondary border-b border-secondary pb-1 hover:text-secondary-fixed transition-colors font-bold uppercase"
              >
                Ver todas
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              {[
                { name: "Ciclismo", img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=300&auto=format&fit=crop&q=80" },
                { name: "Wearables deportivos", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80" },
                { name: "Golf", img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=300&auto=format&fit=crop&q=80" },
                { name: "Outdoor", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&auto=format&fit=crop&q=80" },
                { name: "Boardsports", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&auto=format&fit=crop&q=80" },
                { name: "Camping Premium", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&auto=format&fit=crop&q=80" }
              ].map(cat => (
                <Link 
                  key={cat.name} 
                  href={`/catalogo?category=${encodeURIComponent(cat.name)}`} 
                  className="group relative aspect-[3/4] overflow-hidden bg-primary rounded-sm border border-outline-variant"
                >
                  <img 
                    className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700"
                    alt={cat.name}
                    src={cat.img} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-75"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-cta text-xs text-white uppercase tracking-widest group-hover:text-secondary transition-colors font-semibold block text-center">
                      {cat.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-24">
          <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
              <div>
                <span className="font-label-technical text-label-technical text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
                  Selección Expertos
                </span>
                <h2 className="font-headline-md text-headline-md text-primary font-black uppercase">
                  DESTACADOS CERTIFICADOS
                </h2>
              </div>
              <Link 
                href="/catalogo" 
                className="font-cta text-cta text-secondary border-b border-secondary pb-1 hover:text-secondary-fixed transition-colors font-bold uppercase"
              >
                Ver todo el catálogo
              </Link>
            </div>

            {featuredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {featuredProducts.map(product => (
                  <Link 
                    key={product.id}
                    href={`/producto/${product.id}`}
                    className="bg-white border border-outline-variant p-4 group hover:border-primary transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-square mb-4 bg-surface flex items-center justify-center overflow-hidden border border-outline-variant">
                        <img 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          alt={product.title}
                          src={product.images[0]} 
                        />
                        <div className="absolute top-2 left-2 bg-primary text-white font-label-technical text-[9px] px-2 py-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[10px] text-secondary font-variation-settings-fill">verified</span>
                          INSPECCIONADO
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/65 text-white font-label-technical text-[9px] px-2 py-0.5 rounded-sm">
                          {product.category}
                        </div>
                      </div>
                      <span className="font-label-technical text-xs text-on-surface-variant uppercase font-semibold">
                        Socio Técnico Certificado
                      </span>
                      <h4 className="font-headline-sm text-[16px] md:text-[18px] text-primary mb-2 truncate font-bold">
                        {product.title}
                      </h4>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-display-lg text-lg md:text-xl text-primary font-black">
                          ${product.price.toLocaleString("es-MX")} MXN
                        </span>
                        <div className="bg-surface-container-highest px-2 py-1">
                          <span className="font-label-technical text-[10px] text-primary uppercase font-bold">
                            {product.status}
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1 bg-surface-container mb-4">
                        <div 
                          className="h-full bg-secondary" 
                          style={{ 
                            width: product.status === "Mint" ? "98%" : 
                                   product.status === "Excellent" ? "85%" : 
                                   product.status === "Good" ? "70%" : "50%" 
                          }}
                        ></div>
                      </div>
                      <button className="w-full py-3 bg-primary text-white font-cta text-xs uppercase hover:bg-secondary hover:text-primary transition-colors font-bold tracking-wider">
                        Ver Detalles e Historial
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed border-outline-variant bg-surface-container-lowest">
                <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-4">inventory_2</span>
                <p className="font-bold text-lg text-primary">Todos los equipos están en proceso de inspección o ya fueron vendidos.</p>
                <button 
                  onClick={() => window.location.reload()} 
                  className="mt-4 px-6 py-2 bg-secondary text-primary font-cta text-sm uppercase font-bold rounded-sm border border-primary hover:bg-secondary-fixed transition-colors"
                >
                  Actualizar Catálogo
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Technical Certification Banner */}
        <section className="bg-primary py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-12 h-full">
              <div className="col-span-2 border-r border-white/20"></div>
              <div className="col-span-2 border-r border-white/20"></div>
              <div className="col-span-2 border-r border-white/20"></div>
              <div className="col-span-2 border-r border-white/20"></div>
              <div className="col-span-2 border-r border-white/20"></div>
              <div className="col-span-2"></div>
            </div>
          </div>
          <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10 text-center">
            <span className="material-symbols-outlined text-secondary text-6xl mb-8 font-variation-settings-fill">verified_user</span>
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-6 uppercase tracking-tight font-black">
              PRECISIÓN EN CADA FIBRA.
            </h2>
            <p className="text-white/70 font-body-lg max-w-2xl mx-auto mb-10 text-base md:text-lg">
              Nuestro laboratorio de certificación física realiza escaneo de fatiga de materiales, validación de historial por número de serie e inspección de autenticidad para asegurar que tu equipo de alto rendimiento rinda como el primer día.
            </p>
            <Link 
              href="/sobre-nosotros"
              className="inline-block bg-white text-primary font-cta text-cta px-12 py-4 uppercase rounded-sm hover:bg-secondary transition-all font-bold"
            >
              Cómo Funciona la Certificación
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
