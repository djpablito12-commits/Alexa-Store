import {WhatsAppFloat} from "@/components/layout/WhatsAppFloat";
import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/features/cart/CartProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "ALEXA | Moda femenina",
  description: "Ropa femenina deportiva y elegante sport. Moda que te hace única."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR"><body><CartProvider><div className="site-shell"><SiteHeader />{children}<SiteFooter /><WhatsAppFloat /><CartDrawer /></div></CartProvider></body></html>;
}
