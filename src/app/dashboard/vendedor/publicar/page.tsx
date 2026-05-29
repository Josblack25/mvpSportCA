"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace, ProductStatus } from "@/context/MarketplaceContext";
import { useRouter } from "next/navigation";

export default function PublicarProducto() {
  const { currentUser, publishProduct } = useMarketplace();
  const router = useRouter();

  // Guard routing
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "seller") {
      router.push("/");
    }
  }, [currentUser, router]);

  // Form States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState<any>("Ciclismo");
  const [status, setStatus] = useState<ProductStatus>("Excellent");
  const [serialNumber, setSerialNumber] = useState("");
  const [hasInvoice, setHasInvoice] = useState(false);
  const [originalBox, setOriginalBox] = useState(false);
  const [maintenanceHistory, setMaintenanceHistory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Accessories management
  const [accessoryInput, setAccessoryInput] = useState("");
  const [accessories, setAccessories] = useState<string[]>([]);

  // Images mock
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  if (!currentUser) return null;

  const handleAddAccessory = () => {
    if (accessoryInput.trim()) {
      setAccessories([...accessories, accessoryInput.trim()]);
      setAccessoryInput("");
    }
  };

  const handleRemoveAccessory = (index: number) => {
    setAccessories(accessories.filter((_, idx) => idx !== index));
  };

  // Mock uploading photos by selecting random sports gear high-quality unsplash images
  const handleAddMockPhoto = () => {
    const sportsGearImgs = [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80", // Boardsports
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&auto=format&fit=crop&q=80", // Camping
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&auto=format&fit=crop&q=80", // sports
      "https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=800&auto=format&fit=crop&q=80"  // sport
    ];
    // Select one that isn't already uploaded, or pick a random one
    const randomImg = sportsGearImgs[Math.floor(Math.random() * sportsGearImgs.length)];
    setUploadedImages([...uploadedImages, randomImg]);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();

    if (uploadedImages.length === 0) {
      alert("Por favor carga al menos una fotografía de tu equipo deportivo.");
      return;
    }

    if (price <= 0) {
      alert("Por favor ingresa un precio de venta válido.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      publishProduct({
        title,
        description,
        price,
        category,
        status,
        serialNumber,
        hasInvoice,
        originalBox,
        accessories: accessories.length > 0 ? accessories : ["Sin accesorios adicionales"],
        maintenanceHistory: maintenanceHistory || "Sin bitácora de mantenimiento previa declarada.",
        images: uploadedImages,
      });

      setIsSubmitting(false);
      alert("¡Publicación registrada y catalogada de inmediato!");
      router.push("/dashboard/vendedor");
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-margin-desktop py-8 animate-fade-in font-body-md">
        <div className="text-center mb-8">
          <span className="material-symbols-outlined text-secondary text-5xl mb-2 font-variation-settings-fill">add_circle</span>
          <h1 className="font-headline-md text-2xl md:text-3xl font-black text-primary uppercase">Publicar Nuevo Equipo</h1>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto mt-2 leading-relaxed">
            Ingresa las especificaciones físicas reales, número de serie y bitácora técnica. Recuerda que el equipo pasará por una inspección estructural en nuestros laboratorios antes del envío al comprador.
          </p>
        </div>

        <form onSubmit={handlePublish} className="bg-white border border-outline-variant p-6 md:p-8 rounded-sm shadow-xl space-y-6">
          
          {/* Photos and Media Section */}
          <div>
            <h3 className="font-cta text-xs uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
              1. Carga de Fotografías y Video
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                onClick={handleAddMockPhoto}
                className="border-2 border-dashed border-outline-variant hover:border-secondary p-8 text-center rounded-sm cursor-pointer bg-surface hover:bg-secondary-container/10 transition-colors flex flex-col items-center justify-center min-h-[160px]"
              >
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">add_a_photo</span>
                <p className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider">Cargar Fotografía</p>
                <p className="text-[9px] text-on-surface-variant mt-1 leading-normal">Haz clic para simular la selección de una fotografía deportiva de alta calidad.</p>
              </div>

              <div className="border border-outline-variant p-4 bg-surface rounded-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-cta text-[10px] uppercase font-bold text-primary tracking-wider mb-2">Fotografías Cargadas</h4>
                  {uploadedImages.length > 0 ? (
                    <div className="grid grid-cols-4 gap-2">
                      {uploadedImages.map((img, idx) => (
                        <div key={idx} className="relative aspect-square border border-outline-variant rounded-sm overflow-hidden bg-white">
                          <img src={img} alt="mock upload" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[9px] text-on-surface-variant leading-normal">Ninguna foto cargada. Haz clic en el recuadro izquierdo para simular.</p>
                  )}
                </div>
                <div className="border-t border-outline-variant/60 pt-2 mt-2">
                  <label className="block text-[9px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Enlace de Video Demostración (Opcional)</label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full border border-outline-variant p-2 text-[10px] bg-white focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Core Specifications */}
          <div>
            <h3 className="font-cta text-xs uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
              2. Detalles Clave del Equipo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Título del Producto</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Specialized S-Works Tarmac SL7"
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary uppercase"
                />
              </div>
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Precio de Venta ($ MXN)</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={price || ""}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  placeholder="Ej. 169000"
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Categoría del Deporte</label>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary bg-white font-cta uppercase tracking-wider text-[11px]"
                >
                  <option value="Ciclismo">Ciclismo</option>
                  <option value="Wearables deportivos">Wearables deportivos</option>
                  <option value="Golf">Golf</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Boardsports">Boardsports</option>
                  <option value="Camping Premium">Camping Premium</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Estado Físico Estimado</label>
                <div className="grid grid-cols-4 gap-1">
                  {(["Mint", "Excellent", "Good", "Fair"] as ProductStatus[]).map(st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatus(st)}
                      className={`py-2 text-[10px] font-cta uppercase tracking-wider rounded-sm transition-all border ${
                        status === st
                          ? "bg-primary text-white border-primary font-bold"
                          : "bg-surface text-primary border-outline-variant hover:border-primary"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Verification documents specs */}
          <div>
            <h3 className="font-cta text-xs uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
              3. Verificaciones Estructurales
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Número de Serie (Grabado Físico)</label>
                <input
                  type="text"
                  required
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  placeholder="Ej. SN-WORKS-77291-SL7"
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-label-technical"
                />
              </div>
              <div className="flex flex-col justify-end pb-1.5">
                <label className="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer font-cta uppercase tracking-wider text-[11px] h-10 select-none">
                  <input
                    type="checkbox"
                    checked={hasInvoice}
                    onChange={(e) => setHasInvoice(e.target.checked)}
                    className="accent-secondary border-outline-variant rounded-sm"
                  />
                  <span>Tengo la Factura Original</span>
                </label>
              </div>
              <div className="flex flex-col justify-end pb-1.5">
                <label className="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer font-cta uppercase tracking-wider text-[11px] h-10 select-none">
                  <input
                    type="checkbox"
                    checked={originalBox}
                    onChange={(e) => setOriginalBox(e.target.checked)}
                    className="accent-secondary border-outline-variant rounded-sm"
                  />
                  <span>Conservo la Caja Original</span>
                </label>
              </div>
            </div>
          </div>

          {/* Dynamic Accessories */}
          <div>
            <h3 className="font-cta text-xs uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
              4. Accesorios Incluidos
            </h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={accessoryInput}
                onChange={(e) => setAccessoryInput(e.target.value)}
                placeholder="Ej. Soporte Garmin de carbono, baterías de repuesto..."
                className="flex-grow border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary"
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddAccessory())}
              />
              <button
                type="button"
                onClick={handleAddAccessory}
                className="px-5 py-3 bg-primary text-white font-cta text-[10px] uppercase font-bold rounded-sm border border-primary hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
              >
                Agregar
              </button>
            </div>
            {accessories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {accessories.map((acc, idx) => (
                  <div key={idx} className="bg-surface-container border border-outline-variant px-3 py-1.5 text-xs font-cta uppercase tracking-wider text-[10px] rounded-sm flex items-center gap-2">
                    <span>{acc}</span>
                    <button 
                      type="button" 
                      onClick={() => handleRemoveAccessory(idx)}
                      className="material-symbols-outlined text-sm text-error hover:text-red-700"
                    >
                      close
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[9px] text-on-surface-variant leading-normal">Ingresa accesorios adicionales incluidos con la compra para incrementar el valor de tu oferta.</p>
            )}
          </div>

          {/* Maintenance History & Detailed Description */}
          <div>
            <h3 className="font-cta text-xs uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-2 mb-4">
              5. Bitácoras y Bitácora Técnica
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Descripción del Producto (Especificaciones técnicas)</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detalla de forma honesta el estado de desgaste de cada componente, mejoras realizadas, uso brindado, etc..."
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-body-md"
                ></textarea>
              </div>

              <div>
                <label className="block text-[10px] font-cta uppercase tracking-wider font-bold text-primary mb-1">Bitácora de Mantenimiento Reciente</label>
                <textarea
                  rows={2}
                  value={maintenanceHistory}
                  onChange={(e) => setMaintenanceHistory(e.target.value)}
                  placeholder="Ej. Cambio de cadena hace 2 meses en taller oficial Specialized..."
                  className="w-full border border-outline-variant p-3 text-xs focus:outline-none focus:border-secondary font-body-md"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="border-t border-outline-variant pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-primary text-white hover:bg-secondary hover:text-primary transition-all font-cta text-cta uppercase font-black rounded-sm flex items-center justify-center gap-2 border border-primary cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                  CREANDO PUBLICACIÓN CERTIFICADA...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg font-variation-settings-fill">publish</span>
                  Dar de Alta y Catalogar Equipo
                </>
              )}
            </button>
          </div>
        </form>
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}
