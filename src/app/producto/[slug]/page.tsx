"use client";
import type {ManagedProduct} from "@/types/product";
import {useCatalog} from "@/lib/catalog";
import Link from "next/link";
import {useMemo,useState} from "react";
import {useParams} from "next/navigation";
import {ArrowLeft,Minus,Plus,ShoppingBag,Truck,MessageCircle,Ruler,ChevronDown} from "lucide-react";

import {useCart} from "@/features/cart/CartProvider";
import {formatPrice} from "@/lib/format";

export default function ProductDetailPage(){ const demoProducts=useCatalog();
 const params=useParams<{slug:string}>();
 const product=useMemo(()=>demoProducts.find(p=>p.slug===params.slug),[params.slug,demoProducts]);
 const [size,setSize]=useState("");const [color,setColor]=useState("");const [quantity,setQuantity]=useState(1);
 const {addItem}=useCart();
 if(!product)return <main className="section"><h1>Producto no encontrado</h1><Link className="btn" href="/">Volver al inicio</Link></main>;
 const selectedSize=size||product.sizes[0]||"Único";
 const selectedColor=color||product.colors[0]||"Único";
 const stock=product.stock; const managed=product as ManagedProduct;
 return <main className="product-detail-wrap">
  <div className="detail-breadcrumb"><Link href="/">Inicio</Link><span>/</span><Link href={`/categoria/${product.categorySlug}`}>{product.category}</Link><span>/</span><strong>{product.name}</strong></div>
  <section className="product-detail">
   <div className="detail-photo"><img src={product.image} alt={product.name}/>{product.tag&&<span className="product-tag">{product.tag}</span>}</div>
   <div className="detail-info">
    <span className="eyebrow">{product.category} · COLECCIÓN ALEXA</span>
    <h1>{product.name}</h1>
    <div className="detail-price">{formatPrice(product.price)}</div>
    <p className="detail-description">{managed.description || "Elegí tu talle y color."}</p>
    <div className="detail-stock">{stock>0?`Disponibles: ${stock} unidades`:"Consultar disponibilidad"}</div>
    <div className="option-group"><div className="option-title">Elegí tu talle <span>{selectedSize}</span></div><div className="option-list">{product.sizes.map(s=><button key={s} className={`option-chip ${selectedSize===s?"selected":""}`} onClick={()=>setSize(s)}>{s}</button>)}</div></div>
    <details className="detail-size-guide"><summary><Ruler size={17}/> Guía de talles <ChevronDown size={16} className="guide-chevron"/></summary><p>{managed.guide || "Consultá las medidas antes de comprar."}</p></details>
    <div className="option-group"><div className="option-title">Elegí el color <span>{selectedColor}</span></div><div className="option-list">{product.colors.map(c=><button key={c} className={`option-chip ${selectedColor===c?"selected":""}`} onClick={()=>setColor(c)}>{c}</button>)}</div></div>
    <div className="option-group"><div className="option-title">Cantidad</div><div className="quantity-picker"><button onClick={()=>setQuantity(q=>Math.max(1,q-1))} disabled={quantity<=1}><Minus size={15}/></button><strong>{quantity}</strong><button onClick={()=>setQuantity(q=>Math.min(stock,q+1))} disabled={quantity>=stock}><Plus size={15}/></button><small>{stock} en stock</small></div></div>
    <button className="btn detail-add" onClick={()=>addItem(product,selectedSize,selectedColor,quantity)} disabled={stock<1||quantity>stock}><ShoppingBag size={17}/> AGREGAR AL CARRITO</button>
    <div className="detail-promises"><span><Truck size={17}/> Envíos a coordinar</span><span><MessageCircle size={17}/> Atención por WhatsApp</span></div>
    <Link className="back-link" href={`/categoria/${product.categorySlug}`}><ArrowLeft size={15}/> Volver a {product.category}</Link>
   </div>
  </section>
 {((managed.images || []).some(url=>url && url!==product.image)||managed.video)&&<section className="detail-gallery"><h2>Más detalles de la prenda</h2><div className="detail-gallery-grid">{[...new Set(managed.images || [])].filter(url=>url && url!==product.image).map(url=><img key={url} src={url} alt={product.name} loading="lazy"/>)}</div>{managed.video&&<video controls playsInline preload="metadata" src={managed.video}/>}</section>}
 </main>;
}
