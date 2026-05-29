import type { Metadata } from "next";
import "./globals.css";
import { MarketplaceProvider } from "@/context/MarketplaceContext";

export const metadata: Metadata = {
  title: "MERCADO SPORT | Elite Technical Marketplace",
  description: "Marketplace premium para la compra y venta de equipo deportivo usado con certificación e inspección física.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="light h-full antialiased">
      <body className="min-h-full flex flex-col bg-surface font-body-md text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
        <MarketplaceProvider>
          {children}
        </MarketplaceProvider>
      </body>
    </html>
  );
}
