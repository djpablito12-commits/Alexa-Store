"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingCart, Truck, Tag, MessageCircle } from "lucide-react";
import { useCart } from "@/features/cart/CartProvider";

export function SiteHeader(){
  const {totalItems,openCart}=useCart();
  const [menuOpen,setMenuOpen]=useState(false);
  const [query,setQuery]=useState("");
  const submit=(e:React.FormEvent)=>{e.preventDefault();window.location.href=`/buscar?q=${encodeURIComponent(query)}`};
  return <><div className="topbar"><span><Truck size={15}/> Envíos a todo el país</span><i className="separator"/><span><Tag size={15}/> Pagá por transferencia</span><i className="separator"/><span><MessageCircle size={15}/> Consultas por WhatsApp</span></div>
  <header className="header"><div className="header-inner">
    <button className="mobile-menu" aria-label="Abrir menú" onClick={()=>setMenuOpen(!menuOpen)}><Menu size={22}/></button>
    <Link href="/" className="brand-link" aria-label="ALEXA inicio"><Image src="/logo/alexa-logo-transparent.png" alt="Logo ALEXA" width={425} height={353} priority className="brand-logo"/></Link>
    <nav className={`nav ${menuOpen?"mobile-open":""}`}>
      <Link href="/">Inicio</Link><Link href="/#categorias">Categorías</Link><Link href="/categoria/deportiva">Deportiva</Link><Link href="/categoria/elegante-sport">Elegante Sport</Link><Link href="/categoria/invierno">Invierno</Link><Link href="/categoria/verano">Verano</Link><Link href="/ofertas">Ofertas</Link><Link href="/#novedades">Novedades</Link>
    </nav>
    <div className="header-actions"><form className="search-form" onSubmit={submit}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar productos..." aria-label="Buscar productos"/><button aria-label="Buscar"><Search size={15}/></button></form>
      <button className="cart-trigger" onClick={openCart} aria-label="Abrir carrito"><ShoppingCart size={28}/><span className="cart-count">{totalItems}</span></button>
    </div>
  </div></header></>;
}
