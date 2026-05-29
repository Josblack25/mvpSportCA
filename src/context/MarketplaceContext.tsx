"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types definition
export type UserRole = "buyer" | "seller" | "admin" | "guest";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isVerifiedSeller: boolean;
  phone?: string;
  bankAccount?: {
    bankName: string;
    clabe: string;
    holderName: string;
  };
  reputation: number; // 1-5 stars
  avatarUrl?: string;
}

export type ProductStatus = "Mint" | "Excellent" | "Good" | "Fair";
export type EscrowStatus = 
  | "available"                  // Publicado, listo para comprar
  | "pending_seller_shipment"     // Comprado, esperando que el vendedor lo envíe a Mercado Sport
  | "received_at_hq"             // Recibido en Mercado Sport, en fila de inspección
  | "under_inspection"           // Inspectores revisando físicamente
  | "inspection_approved"        // Aprobado, en ruta al comprador
  | "inspection_rejected"        // Diferencias detectadas, renegociación
  | "shipped_to_buyer"           // En camino al comprador
  | "delivered_to_buyer"         // Recibido, periodo de 48h activo
  | "completed"                  // Transacción finalizada, fondos liberados al vendedor
  | "disputed"                   // Comprador abrió disputa
  | "cancelled";                 // Cancelado, fondos devueltos al comprador

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: "Ciclismo" | "Wearables deportivos" | "Golf" | "Outdoor" | "Boardsports" | "Camping Premium";
  status: ProductStatus;
  serialNumber: string;
  hasInvoice: boolean;
  originalBox: boolean;
  accessories: string[];
  maintenanceHistory: string;
  images: string[];
  videoUrl?: string;
  sellerId: string;
  sellerName: string;
  escrowStatus: EscrowStatus;
  buyerId?: string;
  inspectionNotes?: string;
  renegotiationPrice?: number;
  createdAt: string;
}

export interface Dispute {
  id: string;
  productId: string;
  productTitle: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  reason: string;
  description: string;
  status: "open" | "resolved_refunded" | "resolved_released";
  createdAt: string;
  resolvedAt?: string;
}

export interface SellerVerificationData {
  ineFront: string | null; // base64 mock
  ineBack: string | null;  // base64 mock
  selfie: string | null;    // base64 mock
  bankName: string;
  clabe: string;
  holderName: string;
  phoneNumber: string;
  isPhoneVerified: boolean;
  termsAccepted: boolean;
  status: "pending" | "approved" | "none";
}

interface MarketplaceContextType {
  currentUser: User | null;
  users: User[];
  products: Product[];
  disputes: Dispute[];
  verificationData: SellerVerificationData;
  setRole: (role: UserRole) => void;
  loginUser: (email: string, role?: UserRole) => boolean;
  logoutUser: () => void;
  registerUser: (name: string, email: string, role: UserRole) => void;
  publishProduct: (productData: Omit<Product, "id" | "sellerId" | "sellerName" | "escrowStatus" | "createdAt">) => void;
  buyProduct: (productId: string) => void;
  updateEscrowStatus: (productId: string, status: EscrowStatus, notes?: string, renegotiationPrice?: number) => void;
  submitSellerVerification: (data: Partial<SellerVerificationData>) => void;
  approveSellerVerification: (userId: string) => void;
  createDispute: (productId: string, reason: string, description: string) => void;
  resolveDispute: (disputeId: string, resolution: "refund" | "release") => void;
  resetDatabase: () => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

// Initial Mock Data
const INITIAL_USERS: User[] = [
  {
    id: "user-buyer",
    email: "comprador@mercadosport.com",
    name: "Diego Rivera",
    role: "buyer",
    isVerifiedSeller: false,
    reputation: 5,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "user-seller",
    email: "vendedor@mercadosport.com",
    name: "Sofía Martínez",
    role: "seller",
    isVerifiedSeller: true,
    phone: "+52 55 1234 5678",
    bankAccount: {
      bankName: "BBVA México",
      clabe: "012180012345678901",
      holderName: "Sofía Martínez Garza",
    },
    reputation: 4.9,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "user-admin",
    email: "admin@mercadosport.com",
    name: "Mauricio Silva (Inspector Jefe)",
    role: "admin",
    isVerifiedSeller: false,
    reputation: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
  }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "Specialized S-Works Tarmac SL7",
    description: "Bicicleta de ruta de alto rendimiento en fibra de carbono. Equipada con grupo SRAM Red eTap AXS, potenciómetro integrado y ruedas de carbono Roval Rapide CLX. Extremadamente ligera y reactiva, ideal para competencia de ruta. Un solo dueño.",
    price: 169000,
    category: "Ciclismo",
    status: "Mint",
    serialNumber: "SN-WORKS-77291-SL7",
    hasInvoice: true,
    originalBox: true,
    accessories: ["Cargador de baterías SRAM eTap", "Soporte integrado para ciclo computador Garmin", "Espaciadores de dirección adicionales"],
    maintenanceHistory: "Mantenimiento completo realizado en abril 2026 en centro especializado Specialized. Cadena nueva y líquido tubeless recién renovado.",
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&auto=format&fit=crop&q=80"
    ],
    sellerId: "user-seller",
    sellerName: "Sofía Martínez",
    escrowStatus: "available",
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "prod-2",
    title: "Titleist T100 Iron Set 4-PW",
    description: "Set de hierros profesionales Titleist T100 (del 4 al Pitching Wedge). Varillas Project X LZ 6.0 (Stiff) y grips Golf Pride Align. Forjados para un control de trayectoria y precisión milimétrica. Diseñados para jugadores de handicap bajo.",
    price: 24500,
    category: "Golf",
    status: "Excellent",
    serialNumber: "TT-100-IRONS-45892",
    hasInvoice: true,
    originalBox: true,
    accessories: ["Fundas protectoras individuales de neopreno"],
    maintenanceHistory: "Grips cambiados hace 3 meses. Caras y estrías en excelente estado sin picaduras profundas.",
    images: [
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&auto=format&fit=crop&q=80"
    ],
    sellerId: "user-seller",
    sellerName: "Sofía Martínez",
    escrowStatus: "available",
    createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "prod-3",
    title: "La Sportiva G5 Evo High Altitude",
    description: "Botas técnicas para montañismo extremo y escalada en hielo de alta altitud. Cuentan con polaina impermeable Cordura, membrana impermeable GORE-TEX Infinium y sistema de ajuste rápido BOA. Extremadamente cálidas y ligeras.",
    price: 13900,
    category: "Outdoor",
    status: "Mint",
    serialNumber: "LS-G5EVO-88310",
    hasInvoice: false,
    originalBox: true,
    accessories: ["Plantillas térmicas de repuesto", "Manual de mantenimiento BOA"],
    maintenanceHistory: "Utilizadas únicamente en una expedición de 4 días al Pico de Orizaba. Limpieza e impermeabilización preventiva realizada después de la salida.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&auto=format&fit=crop&q=80"
    ],
    sellerId: "user-seller",
    sellerName: "Sofía Martínez",
    escrowStatus: "available",
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "prod-4",
    title: "Garmin Fenix 7X Pro Sapphire Solar",
    description: "Reloj deportivo premium GPS multideporte. Lente de carga solar Power Sapphire, pantalla táctil de 1.4 pulgadas, linterna LED integrada y mapas topográficos preinstalados. Medición avanzada de rendimiento y salud en tiempo real.",
    price: 16500,
    category: "Wearables deportivos",
    status: "Excellent",
    serialNumber: "G-FENIX7X-PRO-SAPH",
    hasInvoice: true,
    originalBox: true,
    accessories: ["Cable de carga original Garmin", "Correa de silicona negra original", "Correa adicional deportiva de nylon"],
    maintenanceHistory: "Batería calibrada y software actualizado a la última versión. Excelente retención de carga.",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80"
    ],
    sellerId: "user-seller",
    sellerName: "Sofía Martínez",
    escrowStatus: "available",
    createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
  }
];

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [verificationData, setVerificationData] = useState<SellerVerificationData>({
    ineFront: null,
    ineBack: null,
    selfie: null,
    bankName: "",
    clabe: "",
    holderName: "",
    phoneNumber: "",
    isPhoneVerified: false,
    termsAccepted: false,
    status: "none",
  });

  // Load from localStorage on mount
  useEffect(() => {
    const localUsers = localStorage.getItem("ms_users");
    const localProducts = localStorage.getItem("ms_products");
    const localDisputes = localStorage.getItem("ms_disputes");
    const localVerification = localStorage.getItem("ms_verification");
    const localCurrent = localStorage.getItem("ms_current_user");

    if (localUsers) setUsers(JSON.parse(localUsers));
    else {
      setUsers(INITIAL_USERS);
      localStorage.setItem("ms_users", JSON.stringify(INITIAL_USERS));
    }

    if (localProducts) setProducts(JSON.parse(localProducts));
    else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem("ms_products", JSON.stringify(INITIAL_PRODUCTS));
    }

    if (localDisputes) setDisputes(JSON.parse(localDisputes));
    else {
      setDisputes([]);
    }

    if (localVerification) setVerificationData(JSON.parse(localVerification));

    if (localCurrent) {
      setCurrentUser(JSON.parse(localCurrent));
    } else {
      // Default to guest or first buyer for easy demo
      setCurrentUser(INITIAL_USERS[0]);
      localStorage.setItem("ms_current_user", JSON.stringify(INITIAL_USERS[0]));
    }
  }, []);

  // Helpers to update localStorage
  const saveUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    localStorage.setItem("ms_users", JSON.stringify(newUsers));
  };

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem("ms_products", JSON.stringify(newProducts));
  };

  const saveDisputes = (newDisputes: Dispute[]) => {
    setDisputes(newDisputes);
    localStorage.setItem("ms_disputes", JSON.stringify(newDisputes));
  };

  const saveVerification = (newVerif: SellerVerificationData) => {
    setVerificationData(newVerif);
    localStorage.setItem("ms_verification", JSON.stringify(newVerif));
  };

  const saveCurrentUser = (newCurrent: User | null) => {
    setCurrentUser(newCurrent);
    if (newCurrent) {
      localStorage.setItem("ms_current_user", JSON.stringify(newCurrent));
    } else {
      localStorage.removeItem("ms_current_user");
    }
  };

  // Change Role on the fly for Demo purposes
  const setRole = (role: UserRole) => {
    if (role === "guest") {
      saveCurrentUser(null);
      return;
    }
    const matched = users.find(u => u.role === role);
    if (matched) {
      saveCurrentUser(matched);
    } else {
      // Create a default if not found
      const newU: User = {
        id: `user-${role}`,
        email: `${role}@mercadosport.com`,
        name: `Demo ${role.toUpperCase()}`,
        role,
        isVerifiedSeller: role === "seller",
        reputation: 5,
      };
      const updatedUsers = [...users, newU];
      saveUsers(updatedUsers);
      saveCurrentUser(newU);
    }
  };

  const loginUser = (email: string, role?: UserRole): boolean => {
    const cleaned = email.toLowerCase().trim();
    let found = users.find(u => u.email === cleaned);
    
    if (!found && role) {
      // Register on the fly
      found = {
        id: `user-${Date.now()}`,
        email: cleaned,
        name: email.split("@")[0],
        role: role,
        isVerifiedSeller: role === "seller",
        reputation: 5
      };
      saveUsers([...users, found]);
    }

    if (found) {
      saveCurrentUser(found);
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    saveCurrentUser(null);
  };

  const registerUser = (name: string, email: string, role: UserRole) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: email.toLowerCase().trim(),
      name,
      role,
      isVerifiedSeller: false,
      reputation: 5,
    };
    saveUsers([...users, newUser]);
    saveCurrentUser(newUser);
  };

  const publishProduct = (productData: Omit<Product, "id" | "sellerId" | "sellerName" | "escrowStatus" | "createdAt">) => {
    if (!currentUser) return;
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      escrowStatus: "available",
      createdAt: new Date().toISOString(),
    };
    saveProducts([newProduct, ...products]);
  };

  const buyProduct = (productId: string) => {
    if (!currentUser) return;
    const updated = products.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          escrowStatus: "pending_seller_shipment" as EscrowStatus,
          buyerId: currentUser.id,
        };
      }
      return p;
    });
    saveProducts(updated);
  };

  const updateEscrowStatus = (productId: string, status: EscrowStatus, notes?: string, renegotiationPrice?: number) => {
    const updated = products.map(p => {
      if (p.id === productId) {
        const upProd = { ...p, escrowStatus: status };
        if (notes !== undefined) upProd.inspectionNotes = notes;
        if (renegotiationPrice !== undefined) upProd.renegotiationPrice = renegotiationPrice;
        return upProd;
      }
      return p;
    });
    saveProducts(updated);
  };

  const submitSellerVerification = (data: Partial<SellerVerificationData>) => {
    const updated = {
      ...verificationData,
      ...data,
      status: "pending" as const,
    };
    saveVerification(updated);

    // Also update current user details temporarily to show they submitted
    if (currentUser && currentUser.role === "seller") {
      const updatedUser: User = {
        ...currentUser,
        phone: data.phoneNumber || currentUser.phone,
        bankAccount: (data.bankName && data.clabe && data.holderName) ? {
          bankName: data.bankName,
          clabe: data.clabe,
          holderName: data.holderName,
        } : currentUser.bankAccount,
      };
      saveCurrentUser(updatedUser);
      saveUsers(users.map(u => u.id === currentUser.id ? updatedUser : u));
    }
  };

  const approveSellerVerification = (userId: string) => {
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        const updated = { ...u, isVerifiedSeller: true };
        if (currentUser && currentUser.id === userId) {
          saveCurrentUser(updated);
        }
        return updated;
      }
      return u;
    });
    saveUsers(updatedUsers);
    saveVerification({
      ...verificationData,
      status: "approved",
    });
  };

  const createDispute = (productId: string, reason: string, description: string) => {
    if (!currentUser) return;
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    const newDispute: Dispute = {
      id: `disp-${Date.now()}`,
      productId,
      productTitle: prod.title,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      sellerId: prod.sellerId,
      reason,
      description,
      status: "open",
      createdAt: new Date().toISOString(),
    };

    saveDisputes([newDispute, ...disputes]);
    updateEscrowStatus(productId, "disputed");
  };

  const resolveDispute = (disputeId: string, resolution: "refund" | "release") => {
    const disp = disputes.find(d => d.id === disputeId);
    if (!disp) return;

    // Update dispute status
    const updatedDisputes = disputes.map(d => {
      if (d.id === disputeId) {
        return {
          ...d,
          status: resolution === "refund" ? ("resolved_refunded" as const) : ("resolved_released" as const),
          resolvedAt: new Date().toISOString(),
        };
      }
      return d;
    });
    saveDisputes(updatedDisputes);

    // Update product escrow status
    updateEscrowStatus(
      disp.productId, 
      resolution === "refund" ? "cancelled" : "completed",
      `Disputa resuelta por administración: Fondos ${resolution === "refund" ? "reembolsados al comprador" : "liberados al vendedor"}.`
    );
  };

  const resetDatabase = () => {
    localStorage.removeItem("ms_users");
    localStorage.removeItem("ms_products");
    localStorage.removeItem("ms_disputes");
    localStorage.removeItem("ms_verification");
    localStorage.removeItem("ms_current_user");

    setUsers(INITIAL_USERS);
    setProducts(INITIAL_PRODUCTS);
    setDisputes([]);
    setVerificationData({
      ineFront: null,
      ineBack: null,
      selfie: null,
      bankName: "",
      clabe: "",
      holderName: "",
      phoneNumber: "",
      isPhoneVerified: false,
      termsAccepted: false,
      status: "none",
    });
    setCurrentUser(INITIAL_USERS[0]);

    localStorage.setItem("ms_users", JSON.stringify(INITIAL_USERS));
    localStorage.setItem("ms_products", JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem("ms_current_user", JSON.stringify(INITIAL_USERS[0]));
  };

  return (
    <MarketplaceContext.Provider
      value={{
        currentUser,
        users,
        products,
        disputes,
        verificationData,
        setRole,
        loginUser,
        logoutUser,
        registerUser,
        publishProduct,
        buyProduct,
        updateEscrowStatus,
        submitSellerVerification,
        approveSellerVerification,
        createDispute,
        resolveDispute,
        resetDatabase,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error("useMarketplace must be used within a MarketplaceProvider");
  }
  return context;
};
