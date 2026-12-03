"use client";
import Link from "next/link";
import {useMemo,useState} from "react";
import {useParams} from "next/navigation";
import {ArrowLeft,Minus,Plus,ShoppingBag,Truck,MessageCircle} from "lucide-react";
import {demoProducts} from "@/data/products";
import {useCart} from "@/features/cart/CartProvider";
import {formatPrice} from "@/lib/format";

export default function ProductDetailPage(){
 const params=useParams<{slug:string}>();
 const product=useMemo(()=>demoProducts.find(p=>p.slug===params.slug),[params.slug]);
 const [size,setSize]=useState("");const [color,setColor]=useState("");const [quantity,setQuantity]=useState(1);
 const {addItem}=useCart();
 if(!product)return <main className="section"><h1>Producto no encontrado</h1><Link className="btn" href="/">Volver al inicio</Link></main>;
 const selectedSize=size||product.sizes[0]||"Único";
 const selectedColor=color||product.colors[0]||"Único";
 const stock=product.stock;
 return <main className="product-detail-wrap">
  <div className="detail-breadcrumb"><Link href="/">Inicio</Link><span>/</span><Link href={`/categoria/${product.categorySlug}`}>{product.category}</Link><span>/</span><strong>{product.name}</strong></div>
  <section className="product-detail">
   <div className="detail-photo"><img src={product.image} alt={product.name}/>{product.tag&&<span className="product-tag">{product.tag}</span>}</div>
   <div className="detail-info">
    <span className="eyebrow">{product.category} · COLECCIÓN ALEXA</span>
    <h1>{product.name}</h1>
    <div className="detail-price">{formatPrice(product.price)}</div>
    <p className="detail-description">Una prenda seleccionada para acompañar tu estilo. Elegí el talle y color que prefieras y agregala a tu pedido.</p>
    <div className="detail-stock">{stock>0?`Disponibles: ${stock} unidades`:"Consultar disponibilidad"}</div>
    <div className="option-group"><div className="option-title">Elegí tu talle <span>{selectedSize}</span></div><div className="option-list">{product.sizes.map(s=><button key={s} className={`option-chip ${selectedSize===s?"selected":""}`} onClick={()=>setSize(s)}>{s}</button>)}</div></div>
    <div className="option-group"><div className="option-title">Elegí el color <span>{selectedColor}</span></div><div className="option-list">{product.colors.map(c=><button key={c} className={`option-chip ${selectedColor===c?"selected":""}`} onClick={()=>setColor(c)}>{c}</button>)}</div></div>
    <div className="option-group"><div className="option-title">Cantidad</div><div className="quantity-picker"><button onClick={()=>setQuantity(q=>Math.max(1,q-1))} disabled={quantity<=1}><Minus size={15}/></button><strong>{quantity}</strong><button onClick={()=>setQuantity(q=>Math.min(stock,q+1))} disabled={quantity>=stock}><Plus size={15}/></button><small>{stock} en stock</small></div></div>
    <button className="btn detail-add" onClick={()=>addItem(product,selectedSize,selectedColor,quantity)} disabled={stock<1||quantity>stock}><ShoppingBag size={17}/> AGREGAR AL CARRITO</button>
    <div className="detail-promises"><span><Truck size={17}/> Envíos a coordinar</span><span><MessageCircle size={17}/> Atención por WhatsApp</span></div>
    <Link className="back-link" href={`/categoria/${product.categorySlug}`}><ArrowLeft size={15}/> Volver a {product.category}</Link>
   </div>
  </section>
 </main>;
}
