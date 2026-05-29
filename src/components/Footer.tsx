"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary border-t-4 border-secondary mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-margin-desktop py-stack-lg gap-gutter max-w-container-max mx-auto">
        <div className="flex flex-col gap-2 items-center md:items-start mb-6 md:mb-0">
          <span className="font-headline-sm text-headline-sm font-black text-on-primary tracking-tighter">MERCADO SPORT</span>
          <p className="font-label-technical text-label-technical text-on-primary-container text-xs">PRECISIÓN EN ALTO RENDIMIENTO.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-6 md:mb-0">
          <Link href="/sobre-nosotros" className="font-body-md text-sm text-on-primary-container hover:text-on-primary transition-colors uppercase tracking-wider">
            Certificación
          </Link>
          <Link href="/terminos" className="font-body-md text-sm text-on-primary-container hover:text-on-primary transition-colors uppercase tracking-wider">
            Términos y condiciones
          </Link>
          <Link href="/ayuda" className="font-body-md text-sm text-on-primary-container hover:text-on-primary transition-colors uppercase tracking-wider">
            Ayuda y Soporte
          </Link>
          <Link href="/privacidad" className="font-body-md text-sm text-on-primary-container hover:text-on-primary transition-colors uppercase tracking-wider">
            Privacidad
          </Link>
        </nav>
        <div className="text-center md:text-right">
          <p className="font-label-technical text-label-technical text-on-primary-container text-xs">© {new Date().getFullYear()} MERCADO SPORT</p>
          <p className="text-[10px] text-on-primary-container mt-1 font-label-technical">Intermediario Autorizado y de Confianza.</p>
        </div>
      </div>
    </footer>
  );
};
