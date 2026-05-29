"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";

export default function Verificacion() {
  const { currentUser, verificationData, submitSellerVerification } = useMarketplace();
  const router = useRouter();

  // Guard routing
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "seller") {
      router.push("/");
    }
  }, [currentUser, router]);

  // Form states
  const [ineFrontMocked, setIneFrontMocked] = useState(false);
  const [ineBackMocked, setIneBackMocked] = useState(false);
  const [selfieMocked, setSelfieMocked] = useState(false);

  const [bankName, setBankName] = useState(verificationData.bankName || "");
  const [clabe, setClabe] = useState(verificationData.clabe || "");
  const [holderName, setHolderName] = useState(verificationData.holderName || currentUser?.name || "");

  const [phoneNumber, setPhoneNumber] = useState(verificationData.phoneNumber || "");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [systemOtp, setSystemOtp] = useState("");
  const [isPhoneVerified, setIsPhoneVerified] = useState(verificationData.isPhoneVerified || false);

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  if (!currentUser) return null;

  // Mock Uploads
  const handleUploadMock = (docType: "front" | "back" | "selfie") => {
    if (docType === "front") setIneFrontMocked(true);
    if (docType === "back") setIneBackMocked(true);
    if (docType === "selfie") setSelfieMocked(true);
  };

  // Mock SMS OTP
  const handleSendOtp = () => {
    if (!phoneNumber) return;
    const generated = Math.floor(1000 + Math.random() * 9000).toString();
    setSystemOtp(generated);
    setOtpSent(true);
    // Display simulated SMS alert
    alert(`[Mercado Sport SMS Simulator] Tu código de verificación OTP es: ${generated}`);
  };

  const handleVerifyOtp = () => {
    if (otpCode === systemOtp) {
      setIsPhoneVerified(true);
      alert("¡Número telefónico validado con éxito!");
    } else {
      alert("Código OTP incorrecto. Revisa el simulador e inténtalo de nuevo.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!ineFrontMocked || !ineBackMocked || !selfieMocked) {
      alert("Debes cargar todos los documentos oficiales requeridos (INE frente, INE reverso y Selfie).");
      return;
    }

    if (!isPhoneVerified) {
      alert("Debes validar tu número telefónico con el código OTP enviado.");
      return;
    }

    if (!termsAccepted) {
      alert("Debes aceptar los términos y condiciones de autenticidad.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      submitSellerVerification({
        ineFront: "mock_ine_front_data",
        ineBack: "mock_ine_back_data",
        selfie: "mock_selfie_data",
        bankName,
        clabe,
        holderName,
        phoneNumber,
        isPhoneVerified,
        termsAccepted,
      });
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in font-body-md">
        {/* Verification Status Banner */}
        {verificationData.status === "approved" || currentUser.isVerifiedSeller ? (
          <div className="bg-secondary-fixed text-on-secondary-fixed border border-secondary p-8 text-center rounded-sm max-w-2xl mx-auto my-12 shadow-lg">
            <span className="material-symbols-outlined text-5xl mb-4 font-variation-settings-fill">verified_user</span>
            <h2 className="font-headline-sm text-2xl font-black uppercase mb-2">IDENTIDAD VERIFICADA CON ÉXITO</h2>
            <p className="text-xs max-w-md mx-auto leading-relaxed">
              Felicidades. Tu perfil de vendedor ha sido completamente validado físicamente por nuestros inspectores. Ya puedes publicar y vender tus equipos con absoluta tranquilidad.
            </p>
            <button 
              onClick={() => router.push("/dashboard/vendedor")}
              className="mt-6 px-6 py-3 bg-primary text-white font-cta text-xs uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-all"
            >
              Ir a mi Panel de Vendedor
            </button>
          </div>
        ) : submitSuccess || verificationData.status === "pending" ? (
          <div className="bg-primary text-white border border-outline-variant p-8 text-center rounded-sm max-w-2xl mx-auto my-12 shadow-lg">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4 animate-pulse">pending_actions</span>
            <h2 className="font-headline-sm text-2xl font-black uppercase mb-2">VERIFICACIÓN EN PROCESO</h2>
            <p className="text-xs text-on-primary-container max-w-md mx-auto leading-relaxed">
              Tus documentos oficiales y cuenta bancaria han sido cargados de forma segura en nuestro Fideicomiso. Nuestros inspectores están validando la autenticidad.
            </p>
            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-sm text-left max-w-sm mx-auto">
              <span className="font-label-technical text-secondary text-[10px] uppercase font-bold tracking-wider block mb-1">Nota del Simulador</span>
              <p className="text-[9px] text-white/70 leading-normal">
                Usa el <strong>Controlador de Simulación</strong> en la esquina inferior derecha para cambiar de rol al de <strong>Inspector / Administrador</strong>, donde podrás revisar esta solicitud, validar los documentos y aprobar el perfil.
              </p>
            </div>
            <button 
              onClick={() => router.push("/dashboard/vendedor")}
              className="mt-6 px-6 py-3 bg-white text-primary font-cta text-xs uppercase font-bold rounded-sm border border-white hover:bg-secondary hover:border-secondary transition-all"
            >
              Ir a mi Panel Vendedor
            </button>
          </div>
        ) : (
          /* Verification Form */
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="material-symbols-outlined text-secondary text-5xl mb-3">lock_open</span>
              <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary uppercase">VERIFICACIÓN DE IDENTIDAD</h1>
              <p className="text-xs text-on-surface-variant max-w-md mx-auto mt-2 leading-relaxed">
                Mercado Sport actúa como intermediario de confianza. Todos los vendedores deben autenticar su INE, selfie, número y cuenta de banco para evitar fraudes en el fideicomiso.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white border border-outline-variant p-6 md:p-8 rounded-sm shadow-xl space-y-8">
              {/* Step 1: Upload Documents */}
              <div>
                <h3 className="font-cta text-sm uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
                  1. Carga de Documentos Oficiales
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* INE Front */}
                  <div className="border border-dashed border-outline-variant p-4 text-center rounded-sm flex flex-col items-center justify-between bg-surface min-h-[200px]">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">badge</span>
                    <h4 className="font-cta text-[11px] font-bold text-primary uppercase tracking-wider">INE Frente</h4>
                    <p className="text-[9px] text-on-surface-variant my-2 leading-normal">Fotografía clara y legible del frente de tu identificación oficial.</p>
                    {ineFrontMocked ? (
                      <div className="text-secondary flex items-center gap-1 text-[10px] font-label-technical font-bold uppercase mt-2">
                        <span className="material-symbols-outlined text-sm font-variation-settings-fill">check_circle</span>
                        Cargada: ine_frente.jpg
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleUploadMock("front")}
                        className="px-4 py-2 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
                      >
                        Subir Archivo
                      </button>
                    )}
                  </div>

                  {/* INE Back */}
                  <div className="border border-dashed border-outline-variant p-4 text-center rounded-sm flex flex-col items-center justify-between bg-surface min-h-[200px]">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">badge</span>
                    <h4 className="font-cta text-[11px] font-bold text-primary uppercase tracking-wider">INE Reverso</h4>
                    <p className="text-[9px] text-on-surface-variant my-2 leading-normal">Fotografía clara del reverso de tu identificación con tu firma visible.</p>
                    {ineBackMocked ? (
                      <div className="text-secondary flex items-center gap-1 text-[10px] font-label-technical font-bold uppercase mt-2">
                        <span className="material-symbols-outlined text-sm font-variation-settings-fill">check_circle</span>
                        Cargada: ine_reverso.jpg
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleUploadMock("back")}
                        className="px-4 py-2 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
                      >
                        Subir Archivo
                      </button>
                    )}
                  </div>

                  {/* Selfie with ID */}
                  <div className="border border-dashed border-outline-variant p-4 text-center rounded-sm flex flex-col items-center justify-between bg-surface min-h-[200px]">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">photo_camera</span>
                    <h4 className="font-cta text-[11px] font-bold text-primary uppercase tracking-wider">Selfie con ID</h4>
                    <p className="text-[9px] text-on-surface-variant my-2 leading-normal">Fotografía de tu rostro sosteniendo tu INE al lado para corroborar facciones.</p>
                    {selfieMocked ? (
                      <div className="text-secondary flex items-center gap-1 text-[10px] font-label-technical font-bold uppercase mt-2">
                        <span className="material-symbols-outlined text-sm font-variation-settings-fill">check_circle</span>
                        Cargada: selfie_rostro.jpg
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleUploadMock("selfie")}
                        className="px-4 py-2 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
                      >
                        Subir Archivo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2: Phone Verification */}
              <div>
                <h3 className="font-cta text-sm uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
                  2. Validación de Teléfono (SMS OTP)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Número Celular (10 dígitos)</label>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        maxLength={10}
                        disabled={isPhoneVerified}
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                        placeholder="5512345678"
                        className="flex-grow border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
                      />
                      {!isPhoneVerified && (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          disabled={phoneNumber.length !== 10}
                          className="px-4 py-3 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {otpSent ? "Reenviar Código" : "Enviar SMS"}
                        </button>
                      )}
                    </div>
                  </div>

                  {otpSent && !isPhoneVerified && (
                    <div className="animate-fade-in">
                      <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Ingresa el Código Recibido</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                          placeholder="1234"
                          className="flex-grow border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary text-center font-bold tracking-widest"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="px-4 py-3 bg-secondary text-primary font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary-fixed transition-colors cursor-pointer"
                        >
                          Validar
                        </button>
                      </div>
                    </div>
                  )}

                  {isPhoneVerified && (
                    <div className="p-3 bg-secondary-container text-on-secondary-container border border-secondary text-xs flex gap-2 items-center rounded-sm h-12">
                      <span className="material-symbols-outlined text-lg font-variation-settings-fill">check_circle</span>
                      <span className="font-cta text-[10px] uppercase font-bold">Celular Validado Exitosamente</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Step 3: Bank Account */}
              <div>
                <h3 className="font-cta text-sm uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
                  3. Información de Retiros Bancarios
                </h3>
                <p className="text-[10px] text-on-surface-variant leading-normal mb-4">
                  Ingresa los detalles de la cuenta de banco a la cual se liberarán las transferencias SPEI una vez completadas las inspecciones físicas y confirmada la entrega al comprador.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Institución Bancaria</label>
                    <input
                      type="text"
                      required
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      placeholder="BBVA, Banorte, Santander..."
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">CLABE Interbancaria (18 dígitos)</label>
                    <input
                      type="text"
                      required
                      maxLength={18}
                      value={clabe}
                      onChange={(e) => setClabe(e.target.value.replace(/\D/g, ""))}
                      placeholder="012180012345678901"
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-label-technical"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Nombre Completo del Titular</label>
                    <input
                      type="text"
                      required
                      value={holderName}
                      onChange={(e) => setHolderName(e.target.value)}
                      placeholder="Juan Pérez Domínguez"
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary uppercase"
                    />
                  </div>
                </div>
              </div>

              {/* Step 4: Final Consent */}
              <div className="border-t border-outline-variant pt-6 space-y-4">
                <label className="flex items-start gap-2 text-xs text-on-surface-variant cursor-pointer font-cta uppercase tracking-wider text-[10px] leading-relaxed">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="accent-secondary border-outline-variant rounded-sm mt-0.5"
                  />
                  <span>
                    Declaro bajo protesta de decir verdad que toda la información provista, número de serie de mis equipos publicados y documentos de identidad oficiales son 100% auténticos y míos. Comprendo que la falsificación de identidad amerita suspensión inmediata y retención legal de fondos.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-cta uppercase font-black rounded-sm flex items-center justify-center gap-2 border border-primary cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                      ENVIANDO DOCUMENTOS DE IDENTIDAD...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-lg font-variation-settings-fill">verified_user</span>
                      Solicitar Validación Técnica
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
