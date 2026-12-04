"use client";
import {useCatalog} from "@/lib/catalog";
import {HeroCarousel} from "@/components/home/HeroCarousel";
import Link from "next/link";
import { ProductGrid } from "@/components/products/ProductGrid";


const categoryImages = [
  ["Deportiva","/categoria/deportiva","https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=700&q=85"],
  ["Elegante Sport","/categoria/elegante-sport","https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=85"],
  ["Invierno","/categoria/invierno","https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=85"],
  ["Verano","/categoria/verano","https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700&q=85"]
];

export default function HomePage(){ const demoProducts=useCatalog();
  return <main>
    <HeroCarousel />
    <section className="section" id="categorias"><div className="section-heading"><span>Encontrá tu estilo</span><div className="heading-rule"><h2>Categorías</h2></div></div>
      <div className="category-grid">{categoryImages.map(([name,href,image],i)=><Link className="category-tile" href={href} key={name}><img src={image} alt="" /><strong>{name}</strong><small>0{i+1}</small></Link>)}</div>
    </section>
    <section className="section" id="novedades"><div className="section-heading"><span>Recién llegados</span><div className="heading-rule"><h2>Novedades</h2></div></div><ProductGrid products={demoProducts.slice(0,16)} /></section>
    <section className="section" id="ofertas"><div className="page-intro" style={{border:"1px solid var(--gold)"}}><span className="eyebrow">Oportunidades especiales</span><h1>Promociones ALEXA</h1><p>Descubrí las prendas seleccionadas y promociones de temporada.</p><div style={{marginTop:18}}><Link className="btn btn-gold" href="/ofertas">VER OFERTAS</Link></div></div></section>
    <section className="section"><div className="benefits"><div className="benefit">♧　Envíos a coordinar a todo el país</div><div className="benefit">◇　Pagá por transferencia</div><div className="benefit">♡　Moda con estilo</div></div></section>
  </main>;
}
