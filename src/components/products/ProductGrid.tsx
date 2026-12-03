import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";

export function ProductGrid({products}:{products:Product[]}){
 if(!products.length)return <p style={{textAlign:"center",padding:30,color:"var(--muted)"}}>No encontramos productos con esos filtros.</p>;
 return <div className="product-grid">{products.map(p=><article className="product-card" key={p.id}>
   <Link className="product-card-link" href={`/producto/${p.slug}`} aria-label={`Ver ${p.name}`}>
    <div className="product-image"><img src={p.image} alt={p.name}/>{p.tag&&<span className="product-tag">{p.tag}</span>}<span className="product-view">Ver detalle <ArrowUpRight size={14}/></span></div>
    <div className="product-info"><h3>{p.name}</h3><p>{p.category} · {p.stock>0?`Stock: ${p.stock}`:"Consultar disponibilidad"}</p><div className="price">{formatPrice(p.price)}</div></div>
   </Link>
   <div className="product-card-action"><Link className="btn" href={`/producto/${p.slug}`}>VER ARTÍCULO</Link></div>
 </article>)}</div>;
}
