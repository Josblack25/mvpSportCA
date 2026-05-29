"use client";

import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import Link from "next/link";

export default function SobreNosotros() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-12 animate-fade-in font-body-md">
        
        {/* Banner Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="font-label-technical text-secondary text-xs uppercase tracking-widest block mb-2 font-bold">
            Intermediación de Confianza
          </span>
          <h1 className="font-display-lg text-3xl md:text-5xl font-black text-primary uppercase mb-6 leading-tight tracking-tight">
            NUESTRO PROCESO DE INSPECCIÓN FISICA
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
            Mercado Sport se especializa en mitigar al 100% el fraude en la compra de equipo deportivo premium de segunda mano. Todo producto transita físicamente por nuestros laboratorios técnicos antes de llegar a tus manos.
          </p>
        </div>

        {/* Workflow Graphic block */}
        <div className="bg-white border border-outline-variant p-6 md:p-10 rounded-sm mb-16 shadow-md">
          <h2 className="font-headline-sm text-xl font-black text-primary uppercase mb-8 tracking-wide text-center">
            EL FLUJO OPERATIVO SEGURO
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter relative">
            
            {[
              { 
                step: "01", 
                title: "Publicación y Filtro", 
                desc: "El vendedor describe honestamente el equipo, su número de serie y bitácora técnica." 
              },
              { 
                step: "02", 
                title: "Pago en Custodia (Escrow)", 
                desc: "El comprador paga vía SPEI o Tarjeta. Los fondos quedan bloqueados en custodia de forma segura." 
              },
              { 
                step: "03", 
                title: "Inspección de Fatiga", 
                desc: "El vendedor nos envía el producto. Analizamos número de serie, fisuras de carbono e hidráulica." 
              },
              { 
                step: "04", 
                title: "Entrega y Liberación", 
                desc: "Si coincide, re-empacamos con sello y enviamos. Tras 48h de tu aprobación, liberamos los fondos." 
              }
            ].map((node, idx) => (
              <div key={idx} className="relative p-6 bg-surface border border-outline-variant rounded-sm flex flex-col justify-between group hover:border-primary transition-all">
                <span className="font-display-lg text-5xl text-secondary font-black opacity-45 mb-4 block leading-none">
                  {node.step}
                </span>
                <div>
                  <h3 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-2">
                    {node.title}
                  </h3>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    {node.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Laboratory standards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-16 items-center">
          <div>
            <span className="font-label-technical text-secondary text-xs uppercase tracking-widest block mb-2 font-bold">
              Estándares Técnicos
            </span>
            <h2 className="font-headline-sm text-2xl font-black text-primary uppercase mb-6 leading-tight">
              120+ PUNTOS DE CONTROL FÍSICO
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              Nuestros laboratorios están equipados con escáneres estructurales y durómetros que permiten diagnosticar el desgaste real en componentes críticos:
            </p>
            <ul className="space-y-3 text-xs text-on-surface-variant font-cta uppercase tracking-wider text-[11px]">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">done</span>
                Integridad estructural del cuadro de carbono (cero microfisuras internas).
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">done</span>
                Validación de procedencia legal mediante chequeo del número de serie original.
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">done</span>
                Revisión del sistema hidráulico y compresión en amortiguadores y frenos.
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">done</span>
                Desgaste real en transmisiones de ciclismo o varillas de fibra de carbono.
              </li>
            </ul>
          </div>
          <div className="aspect-video md:aspect-square bg-primary border border-outline-variant overflow-hidden rounded-sm relative">
            <img 
              src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&auto=format&fit=crop&q=80" 
              alt="Laboratorio de inspección Mercado Sport" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-label-technical text-secondary text-[10px] uppercase font-bold tracking-widest block mb-1">Diagnóstico Profesional</span>
              <p className="text-xs text-white leading-relaxed">Laboratorios certificados en la Ciudad de México y Monterrey.</p>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-primary text-white p-8 md:p-12 text-center rounded-sm relative overflow-hidden">
          <h2 className="font-display-lg text-2xl md:text-3xl font-black uppercase mb-4 tracking-tight">¿LISTO PARA COMPRAR O VENDER CON TRANQUILIDAD?</h2>
          <p className="text-xs text-on-primary-container max-w-xl mx-auto mb-8 leading-relaxed">
            Únete a la mayor red de deportistas de alto rendimiento de México. Todos tus fondos están 100% protegidos por fideicomisos seguros.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalogo" className="bg-secondary text-primary font-cta text-xs uppercase font-black px-8 py-4 rounded-sm hover:bg-secondary-fixed transition-colors border border-primary">
              Comprar Equipo Certificado
            </Link>
            <Link href="/dashboard/vendedor/publicar" className="bg-transparent border border-white text-white font-cta text-xs uppercase font-black px-8 py-4 rounded-sm hover:bg-white/10 transition-colors">
              Publicar un Artículo
            </Link>
          </div>
        </div>

      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
