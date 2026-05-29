"use client";

import React, { useState, use } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductoDetail({ params }: PageProps) {
  const { id } = use(params);
  const { products, buyProduct, currentUser } = useMarketplace();
  const router = useRouter();

  // Find product
  const product = products.find(p => p.id === id);

  // Active image state
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // Checkout modal states
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "spei">("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [speiReference, setSpeiReference] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-surface">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center py-20 px-4">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">search_off</span>
          <h2 className="font-headline-md text-2xl text-primary font-black uppercase mb-2">Producto no encontrado</h2>
          <p className="text-on-surface-variant mb-6 text-center max-w-sm">El artículo que estás buscando no existe o ya ha sido removido del catálogo.</p>
          <Link href="/catalogo" className="px-6 py-3 bg-secondary text-primary font-cta text-sm uppercase font-bold border border-primary hover:bg-secondary-fixed transition-colors">
            Volver al Catálogo
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Generate SPEI Mock details when chosen
  const handleOpenCheckout = () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    // Generate a mockup SPEI CLABE
    const mockClabe = "0121800" + Math.floor(10000000000 + Math.random() * 90000000000).toString();
    setSpeiReference(mockClabe);
    setShowCheckout(true);
  };

  const handlePurchaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Stripe / Mercado Pago processing delay
    setTimeout(() => {
      buyProduct(product.id);
      setIsProcessing(false);
      setShowCheckout(false);
      router.push("/dashboard/comprador");
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-cta uppercase tracking-widest text-on-surface-variant mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <Link href="/catalogo" className="hover:text-primary transition-colors">Catálogo</Link>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <Link href={`/catalogo?category=${encodeURIComponent(product.category)}`} className="hover:text-primary transition-colors">{product.category}</Link>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <span className="text-primary font-bold truncate max-w-[200px]">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-12">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative bg-white border border-outline-variant aspect-square flex items-center justify-center overflow-hidden p-6 rounded-sm">
              <img 
                src={product.images[activeImgIdx]} 
                alt={product.title} 
                className="w-full h-full object-contain"
              />
              <div className="absolute top-4 left-4 bg-primary text-white font-label-technical text-xs px-3 py-1.5 flex items-center gap-1.5 shadow-md">
                <span className="material-symbols-outlined text-sm text-secondary font-variation-settings-fill">verified</span>
                INSPECCIONADO EN LABORATORIO
              </div>
            </div>

            {/* Thumbnail selector */}
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-24 h-24 bg-white border p-1 rounded-sm flex items-center justify-center overflow-hidden transition-all ${
                      activeImgIdx === idx ? "border-secondary ring-2 ring-secondary/20" : "border-outline-variant hover:border-primary"
                    }`}
                  >
                    <img src={img} alt={`${product.title} vista ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Key Details & Buy Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-outline-variant p-6 md:p-8 rounded-sm">
              {/* Badges row */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-secondary-fixed text-on-secondary-fixed text-[10px] font-label-technical uppercase font-bold rounded-sm">
                  <span className="material-symbols-outlined text-xs font-variation-settings-fill">gpp_good</span>
                  Fideicomiso Activo
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-highest text-primary text-[10px] font-label-technical uppercase font-bold rounded-sm">
                  <span className="material-symbols-outlined text-xs">local_shipping</span>
                  Envío Asegurado
                </span>
              </div>

              <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary leading-tight mb-2 uppercase tracking-tight">
                {product.title}
              </h1>
              <p className="font-label-technical text-xs text-on-surface-variant uppercase tracking-wider mb-6">
                Categoría: <strong className="text-primary font-bold">{product.category}</strong>
              </p>

              <div className="border-t border-b border-outline-variant py-4 mb-6">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs text-on-surface-variant uppercase font-cta tracking-wider">Precio de Oportunidad</span>
                  <div className="bg-primary text-secondary font-label-technical text-[10px] px-2 py-0.5 uppercase font-bold">
                    Inspección Incluida
                  </div>
                </div>
                <div className="font-display-lg text-3xl md:text-4xl text-primary font-black">
                  ${product.price.toLocaleString("es-MX")} MXN
                </div>
              </div>

              {/* Physical status box */}
              <div className="bg-surface-container-low p-4 border border-outline-variant rounded-sm mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-cta text-xs uppercase tracking-wider font-bold text-primary">Estado Físico del Equipo:</span>
                  <span className="font-label-technical text-xs font-bold text-secondary uppercase bg-primary px-2 py-0.5 rounded-sm">{product.status}</span>
                </div>
                <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-secondary"
                    style={{ 
                      width: product.status === "Mint" ? "98%" : 
                             product.status === "Excellent" ? "85%" : 
                             product.status === "Good" ? "70%" : "50%" 
                    }}
                  ></div>
                </div>
                <p className="text-[10px] text-on-surface-variant mt-2 leading-relaxed">
                  {product.status === "Mint" && "El equipo está prácticamente nuevo, sin marcas de uso, fisuras cosméticas ni fallas de componentes."}
                  {product.status === "Excellent" && "Signos de uso mínimos o casi imperceptibles. Excelente funcionamiento mecánico comprobado."}
                  {product.status === "Good" && "Señales normales de uso moderado pero completamente funcional. Ningún daño que comprometa el rendimiento."}
                  {product.status === "Fair" && "Desgaste estético visible pero con integridad física y funcional 100% garantizada por nuestros inspectores."}
                </p>
              </div>

              {/* Buy Actions */}
              {product.escrowStatus === "available" ? (
                <button
                  onClick={handleOpenCheckout}
                  className="w-full py-4 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-cta uppercase font-black rounded-lg tracking-widest flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:scale-95 border border-primary"
                >
                  <span className="material-symbols-outlined text-lg font-variation-settings-fill">shopping_cart_checkout</span>
                  Iniciar Compra Protegida
                </button>
              ) : (
                <div className="bg-error-container text-on-error-container p-4 border border-error/20 rounded-sm text-center">
                  <span className="material-symbols-outlined text-2xl mb-1">lock</span>
                  <p className="font-bold text-xs uppercase tracking-wider">Artículo en Custodia / Vendido</p>
                  <p className="text-[10px] mt-1">Este producto ya ha sido comprado y se encuentra en flujo de inspección técnica física.</p>
                </div>
              )}

              <p className="text-[10px] text-center text-on-surface-variant mt-4 leading-normal">
                Transacción respaldada por <strong>Fideicomiso Mercado Sport</strong>. Tu dinero está seguro en custodia hasta la aprobación técnica física de 48 horas.
              </p>
            </div>

            {/* Seller profile box */}
            <div className="bg-white border border-outline-variant p-6 rounded-sm">
              <h4 className="font-cta text-xs uppercase tracking-wider font-black text-primary mb-3">Información del Vendedor</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-container rounded-full flex items-center justify-center font-bold text-primary font-cta text-sm">
                    {product.sellerName.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-primary font-cta uppercase tracking-wider">{product.sellerName}</h5>
                    <div className="flex items-center gap-1 text-[10px] bg-secondary-fixed text-on-secondary-fixed px-1.5 py-0.5 rounded-sm font-label-technical font-semibold mt-0.5">
                      <span className="material-symbols-outlined text-[11px] font-variation-settings-fill">verified</span>
                      VENDEDOR VERIFICADO
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end text-yellow-500 gap-0.5">
                    <span className="material-symbols-outlined text-sm font-variation-settings-fill">star</span>
                    <span className="text-xs font-bold text-primary font-label-technical">4.9</span>
                  </div>
                  <span className="text-[9px] text-on-surface-variant uppercase font-label-technical tracking-wide">Reputación Impecable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed specifications tabs/sections */}
        <div className="bg-white border border-outline-variant p-6 md:p-8 rounded-sm mb-12">
          <h2 className="font-headline-sm text-lg md:text-xl font-black text-primary uppercase border-b border-outline-variant pb-4 mb-6">
            Especificaciones e Historial Técnico
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Box: Specs List */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-3">Detalles Generales</h3>
                <div className="space-y-3 font-body-md text-sm border border-outline-variant p-4 bg-surface rounded-sm">
                  <div className="flex justify-between border-b border-outline-variant pb-2 text-[13px]">
                    <span className="text-on-surface-variant font-cta uppercase text-[11px]">Número de Serie:</span>
                    <span className="font-label-technical text-primary font-bold">{product.serialNumber}</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant pb-2 text-[13px]">
                    <span className="text-on-surface-variant font-cta uppercase text-[11px]">Caja Original:</span>
                    <span className="font-bold text-primary flex items-center gap-1 text-[12px]">
                      {product.originalBox ? (
                        <>
                          <span className="material-symbols-outlined text-secondary text-sm font-variation-settings-fill">check_circle</span>
                          INCLUIDA
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-error text-sm font-variation-settings-fill">cancel</span>
                          NO DISPONIBLE
                        </>
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant pb-2 text-[13px]">
                    <span className="text-on-surface-variant font-cta uppercase text-[11px]">Factura Original:</span>
                    <span className="font-bold text-primary flex items-center gap-1 text-[12px]">
                      {product.hasInvoice ? (
                        <>
                          <span className="material-symbols-outlined text-secondary text-sm font-variation-settings-fill">check_circle</span>
                          ADJUNTADA Y VALIDADA
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-on-surface-variant text-sm">info</span>
                          NO DISPONIBLE
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Accessories Included */}
              <div>
                <h3 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-3">Accesorios Incluidos</h3>
                <ul className="space-y-2 border border-outline-variant p-4 bg-surface rounded-sm">
                  {product.accessories.map((acc, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-on-surface-variant leading-relaxed">
                      <span className="material-symbols-outlined text-secondary text-base">task_alt</span>
                      <span>{acc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Box: Description and Maintenance Logs */}
            <div className="md:col-span-7 flex flex-col gap-6">
              <div>
                <h3 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-3">Descripción Detallada</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-line bg-surface p-4 border border-outline-variant rounded-sm font-body-md">
                  {product.description}
                </p>
              </div>

              <div>
                <h3 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-3">Bitácora de Mantenimiento</h3>
                <div className="bg-surface p-4 border border-outline-variant rounded-sm flex gap-3 items-start">
                  <span className="material-symbols-outlined text-secondary text-2xl font-variation-settings-fill">history</span>
                  <div>
                    <h5 className="text-xs font-bold text-primary font-cta uppercase tracking-wider mb-1">Historial del Propietario</h5>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{product.maintenanceHistory}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* STRIPE / MERCADO PAGO SIMULATED CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-outline-variant rounded-sm shadow-2xl max-w-lg w-full overflow-hidden animate-fade-in font-body-md">
            <div className="bg-primary text-white p-5 flex justify-between items-center border-b-2 border-secondary">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary font-variation-settings-fill">shield_with_heart</span>
                <span className="font-headline-sm text-sm uppercase tracking-wider font-bold">Checkout Protegido (Escrow)</span>
              </div>
              <button 
                onClick={() => setShowCheckout(false)}
                disabled={isProcessing}
                className="material-symbols-outlined text-white/70 hover:text-white transition-colors"
              >
                close
              </button>
            </div>

            <form onSubmit={handlePurchaseSubmit} className="p-6">
              {/* Product mini header */}
              <div className="flex justify-between items-center p-3 bg-surface border border-outline-variant mb-6 rounded-sm">
                <div>
                  <p className="text-xs font-bold text-primary font-cta uppercase tracking-wider truncate max-w-[250px]">{product.title}</p>
                  <p className="text-[10px] text-on-surface-variant font-label-technical uppercase">Fideicomiso temporal Mercado Sport</p>
                </div>
                <div className="text-right font-display-lg text-sm text-primary font-black">
                  ${product.price.toLocaleString("es-MX")} MXN
                </div>
              </div>

              {/* Payment Methods tabs */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`py-3 border flex flex-col items-center justify-center font-cta text-xs uppercase tracking-wider rounded-sm transition-all ${
                    paymentMethod === "card"
                      ? "bg-primary text-white border-primary font-bold"
                      : "bg-surface text-primary border-outline-variant hover:border-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg mb-1">credit_card</span>
                  Tarjeta Débito/Crédito
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("spei")}
                  className={`py-3 border flex flex-col items-center justify-center font-cta text-xs uppercase tracking-wider rounded-sm transition-all ${
                    paymentMethod === "spei"
                      ? "bg-primary text-white border-primary font-bold"
                      : "bg-surface text-primary border-outline-variant hover:border-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg mb-1">payments</span>
                  Transferencia SPEI
                </button>
              </div>

              {paymentMethod === "card" ? (
                /* Card simulated fields */
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Titular de la Tarjeta</label>
                    <input
                      type="text"
                      required
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Juan Pérez"
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Número de Tarjeta</label>
                    <input
                      type="text"
                      required
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                      placeholder="4152 3456 7890 1234"
                      className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Fecha de Expiración</label>
                      <input
                        type="text"
                        required
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').replace(/(.{2})/g, '$1/').replace(/\/$/, ''))}
                        placeholder="12/29"
                        className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="123"
                        className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* SPEI transfer info */
                <div className="bg-surface border border-outline-variant p-4 space-y-3 rounded-sm">
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-xl">info</span>
                    <div>
                      <p className="text-xs font-bold text-primary font-cta uppercase tracking-wider">Instrucciones de Transferencia SPEI</p>
                      <p className="text-[10px] text-on-surface-variant leading-relaxed mt-0.5">
                        Transfiere el monto exacto desde tu banca móvil de cualquier banco de México para que el motor de conciliación automatizado apruebe de inmediato.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-outline-variant pt-3 space-y-2 font-label-technical text-xs">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant font-cta uppercase text-[10px]">Banco Receptor:</span>
                      <span className="text-primary font-bold uppercase">MERCADO SPORT BANK (STP)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant font-cta uppercase text-[10px]">CLABE CLAVE:</span>
                      <span className="text-secondary font-bold select-all">{speiReference}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant font-cta uppercase text-[10px]">Concepto de Pago:</span>
                      <span className="text-primary font-bold">MS-{product.id.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant font-cta uppercase text-[10px]">Monto exacto:</span>
                      <span className="text-primary font-bold">${product.price.toLocaleString("es-MX")} MXN</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy Warning */}
              <div className="mt-6 flex gap-2 items-start text-[10px] text-on-surface-variant leading-normal">
                <span className="material-symbols-outlined text-secondary text-lg">gpp_good</span>
                <p>
                  Estás protegido por el <strong>Fideicomiso Seguro Mercado Sport</strong>. Tus datos bancarios se tokenizan con cifrado SSL SHA-256 de grado militar. El dinero se mantiene en depósito de garantía.
                </p>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full mt-6 py-4 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-cta uppercase font-black rounded-sm flex items-center justify-center gap-2 border border-primary cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                    CONCILIANDO PAGO EN ESCROW...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-lg font-variation-settings-fill">shield</span>
                    AUTORIZAR Y PAGAR ${product.price.toLocaleString("es-MX")} MXN
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <DemoController />
    </div>
  );
}
