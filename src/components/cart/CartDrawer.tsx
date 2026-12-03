"use client";
import { useMemo } from "react";
import { X,Trash2,MessageCircle,ShoppingBag } from "lucide-react";
import { useCart } from "@/features/cart/CartProvider";
import { formatPrice } from "@/lib/format";

export function CartDrawer(){
 const {items,total,totalItems,isOpen,closeCart,changeQuantity,removeItem}=useCart();
 const message=useMemo(()=>{const detail=items.map(({product,quantity,size,color})=>`• ${product.name} | Talle: ${size} | Color: ${color} | Cantidad: ${quantity} — ${formatPrice(product.price*quantity)}`).join("\n");return encodeURIComponent(`Hola ALEXA! Quiero realizar este pedido:\n${detail}\n\nTOTAL: ${formatPrice(total)}\n\nQuisiera coordinar el pago por transferencia y el envío. Enviaré el comprobante por este chat.`)},[items,total]);
 const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"5493424863875";
 return <><button className={`cart-backdrop ${isOpen?"open":""}`} onClick={closeCart} aria-label="Cerrar carrito"/><aside className={`cart-drawer ${isOpen?"open":""}`} aria-hidden={!isOpen}>
  <div className="drawer-head"><div><span className="eyebrow">Tu selección</span><h2>Mi carrito ({totalItems})</h2></div><button className="icon-button" onClick={closeCart} aria-label="Cerrar"><X/></button></div>
  <div className="drawer-items">{items.length===0?<div className="empty-cart"><ShoppingBag size={36}/><p>Tu carrito está vacío.</p><small>Elegí tus prendas favoritas para comenzar.</small></div>:items.map(({product,quantity,size,color})=><div className="cart-line" key={`${product.id}-${size}-${color}`}><img src={product.image} alt={product.name}/><div><h3>{product.name}</h3><p>Talle {size} · {color}</p><p>{formatPrice(product.price)}</p><div className="quantity-controls"><button onClick={()=>changeQuantity(product.id,size,color,-1)} aria-label="Restar">−</button><span>{quantity}</span><button onClick={()=>changeQuantity(product.id,size,color,1)} disabled={quantity>=product.stock} aria-label="Sumar">+</button></div></div><div style={{display:"flex",flexDirection:"column",alignItems:"end",justifyContent:"space-between"}}><strong className="line-price">{formatPrice(product.price*quantity)}</strong><button className="icon-button" onClick={()=>removeItem(product.id,size,color)} aria-label="Eliminar producto"><Trash2 size={15}/></button></div></div>)}</div>
  {items.length>0&&<div className="drawer-foot"><div className="drawer-total"><span>Total</span><span>{formatPrice(total)}</span></div><a className="btn" href={`https://wa.me/${number}?text=${message}`} target="_blank" rel="noreferrer" onClick={closeCart}><MessageCircle size={17}/> FINALIZAR COMPRA POR WHATSAPP</a><p style={{fontSize:10,color:"var(--muted)",textAlign:"center",lineHeight:1.5}}>El pedido se envía a ALEXA. El pago por transferencia y el envío se coordinan por WhatsApp.</p></div>}
 </aside></>;
}
