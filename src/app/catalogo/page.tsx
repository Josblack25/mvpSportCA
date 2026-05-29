"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoController } from "@/components/DemoController";
import { useMarketplace, Product, ProductStatus } from "@/context/MarketplaceContext";
import Link from "next/link";

function CatalogoContent() {
  const { products } = useMarketplace();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Search States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatuses, setSelectedStatuses] = useState<ProductStatus[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [hasInvoiceOnly, setHasInvoiceOnly] = useState(false);
  const [originalBoxOnly, setOriginalBoxOnly] = useState(false);

  // Sync with URL params on load
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setSelectedCategory(catParam);
    }
    const queryParam = searchParams.get("q");
    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, [searchParams]);

  // Categories list
  const categories = ["All", "Ciclismo", "Wearables deportivos", "Golf", "Outdoor", "Boardsports", "Camping Premium"];

  // Toggle status filters
  const handleStatusToggle = (status: ProductStatus) => {
    if (selectedStatuses.includes(status)) {
      setSelectedStatuses(selectedStatuses.filter(s => s !== status));
    } else {
      setSelectedStatuses([...selectedStatuses, status]);
    }
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Must be available for purchase
      if (product.escrowStatus !== "available") return false;

      // Category filter
      if (selectedCategory !== "All" && product.category !== selectedCategory) return false;

      // Search text filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesBrand = product.title.split(" ")[0].toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesBrand) return false;
      }

      // Status filter
      if (selectedStatuses.length > 0 && !selectedStatuses.includes(product.status)) return false;

      // Price filter
      if (product.price > maxPrice) return false;

      // Invoice filter
      if (hasInvoiceOnly && !product.hasInvoice) return false;

      // Box filter
      if (originalBoxOnly && !product.originalBox) return false;

      return true;
    });
  }, [products, selectedCategory, searchQuery, selectedStatuses, maxPrice, hasInvoiceOnly, originalBoxOnly]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedStatuses([]);
    setMaxPrice(200000);
    setHasInvoiceOnly(false);
    setOriginalBoxOnly(false);
    router.push("/catalogo");
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header activeTab={selectedCategory.toLowerCase()} />

      <main className="flex-grow max-w-container-max w-full mx-auto px-4 md:px-margin-desktop py-8">
        {/* Advanced Search Header */}
        <div className="bg-primary text-white p-6 md:p-8 rounded-sm mb-8 shadow-md">
          <span className="font-label-technical text-secondary text-xs uppercase tracking-widest block mb-2 font-bold">
            Búsqueda Avanzada
          </span>
          <h1 className="font-headline-md text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">
            EQUIPO ELITE CERTIFICADO
          </h1>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-3 flex items-center text-on-primary-container">
                <span className="material-symbols-outlined">search</span>
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por marca, modelo, componentes, etc..."
                className="w-full bg-white/10 border border-outline text-white pl-12 pr-4 py-4 focus:outline-none focus:border-secondary placeholder-white/40 font-cta uppercase tracking-widest text-sm rounded-sm"
              />
            </div>
            <div className="flex gap-2">
              <button 
                onClick={clearFilters}
                className="px-6 py-4 bg-white/5 border border-outline text-white hover:bg-white/10 transition-colors font-cta text-xs uppercase tracking-widest rounded-sm"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>

          {/* Categories Quick Bar */}
          <div className="flex gap-2 overflow-x-auto mt-6 pb-2 scrollbar-thin">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-cta uppercase tracking-wider rounded-full transition-all border whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-secondary text-primary border-secondary font-bold"
                    : "bg-transparent text-white/70 border-white/20 hover:border-white hover:text-white"
                }`}
              >
                {cat === "All" ? "Todos" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-gutter">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white border border-outline-variant p-6 rounded-sm sticky top-24">
              <h3 className="font-cta text-sm uppercase tracking-widest font-black text-primary border-b border-outline-variant pb-3 mb-4">
                Filtros
              </h3>

              {/* Status Filter */}
              <div className="mb-6">
                <h4 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-3">Estado Físico</h4>
                <div className="space-y-2">
                  {(["Mint", "Excellent", "Good", "Fair"] as ProductStatus[]).map(status => (
                    <label key={status} className="flex items-center gap-2 text-sm text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px]">
                      <input
                        type="checkbox"
                        checked={selectedStatuses.includes(status)}
                        onChange={() => handleStatusToggle(status)}
                        className="accent-secondary border-outline-variant rounded-sm"
                      />
                      <span>{status}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-cta text-xs uppercase tracking-wider font-bold text-primary">Precio Máximo</h4>
                  <span className="font-label-technical text-xs text-secondary font-bold">${maxPrice.toLocaleString("es-MX")}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="200000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-secondary"
                />
                <div className="flex justify-between text-[10px] text-on-surface-variant font-label-technical mt-1">
                  <span>$5k</span>
                  <span>$100k</span>
                  <span>$200k+</span>
                </div>
              </div>

              {/* Additional Document Filters */}
              <div className="mb-6 border-t border-outline-variant pt-4">
                <h4 className="font-cta text-xs uppercase tracking-wider font-bold text-primary mb-3">Garantías y Certificados</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px]">
                    <input
                      type="checkbox"
                      checked={hasInvoiceOnly}
                      onChange={(e) => setHasInvoiceOnly(e.target.checked)}
                      className="accent-secondary border-outline-variant rounded-sm"
                    />
                    <span>Con Factura Original</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm text-on-surface-variant cursor-pointer hover:text-primary font-cta uppercase tracking-wider text-[11px]">
                    <input
                      type="checkbox"
                      checked={originalBoxOnly}
                      onChange={(e) => setOriginalBoxOnly(e.target.checked)}
                      className="accent-secondary border-outline-variant rounded-sm"
                    />
                    <span>Caja Original Incluida</span>
                  </label>
                </div>
              </div>

              <div className="p-3 bg-surface-container rounded-sm border border-outline-variant">
                <span className="material-symbols-outlined text-secondary text-lg mr-2 font-variation-settings-fill">gpp_good</span>
                <span className="font-label-technical text-[10px] text-primary uppercase font-bold">Compra Protegida Activa</span>
                <p className="text-[9px] text-on-surface-variant mt-1">Fondos retenidos en Escrow seguro y garantía física de 48h tras entrega.</p>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <span className="font-label-technical text-sm text-on-surface-variant uppercase">
                Mostrando <strong className="text-primary font-bold">{filteredProducts.length}</strong> productos
              </span>
              <div className="text-xs text-on-surface-variant font-cta uppercase tracking-widest">
                Ordenado por: <strong className="text-primary font-bold">Recientes</strong>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                {filteredProducts.map(product => (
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
                        <div className="absolute bottom-2 right-2 bg-black/60 text-white font-label-technical text-[9px] px-2 py-0.5 rounded-sm">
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
              <div className="text-center py-20 bg-white border border-outline-variant rounded-sm">
                <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">search_off</span>
                <h3 className="font-headline-sm text-xl text-primary font-black mb-2">No se encontraron productos</h3>
                <p className="text-on-surface-variant max-w-md mx-auto mb-6">
                  Intenta cambiar tus términos de búsqueda o limpiar algunos filtros. Cada semana recibimos e inspeccionamos docenas de nuevos equipos.
                </p>
                <button 
                  onClick={clearFilters}
                  className="px-6 py-3 bg-secondary text-primary font-cta text-xs uppercase font-bold hover:bg-secondary-fixed transition-colors border border-primary"
                >
                  Limpiar Filtros y Reintentar
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <DemoController />
    </div>
  );
}

export default function Catalogo() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen bg-surface">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center py-20 px-4">
          <span className="material-symbols-outlined text-6xl text-secondary animate-spin">sync</span>
          <h2 className="font-headline-sm text-xl text-primary font-black uppercase mt-4">Cargando Catálogo Elite...</h2>
        </main>
        <Footer />
      </div>
    }>
      <CatalogoContent />
    </Suspense>
  );
}
