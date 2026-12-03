"use client";
import { createContext,useContext,useMemo,useState } from "react";
import type { Product } from "@/types/product";
export type CartItem={product:Product;quantity:number;size:string;color:string};
type CartContextValue={items:CartItem[];totalItems:number;total:number;isOpen:boolean;openCart:()=>void;closeCart:()=>void;addItem:(p:Product,size?:string,color?:string,quantity?:number)=>void;changeQuantity:(id:string,size:string,color:string,delta:number)=>void;removeItem:(id:string,size:string,color:string)=>void};
const CartContext=createContext<CartContextValue|null>(null);
export function CartProvider({children}:{children:React.ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);const [isOpen,setOpen]=useState(false);
 const addItem=(product:Product,size=product.sizes[0]||"Único",color=product.colors[0]||"Único",quantity=1)=>{
  setItems(old=>{const existing=old.find(x=>x.product.id===product.id&&x.size===size&&x.color===color);return existing?old.map(x=>x===existing?{...x,quantity:x.quantity+quantity}:x):[...old,{product,quantity,size,color}]});
  setOpen(true);
 };
 const changeQuantity=(id:string,size:string,color:string,delta:number)=>setItems(old=>old.map(x=>x.product.id===id&&x.size===size&&x.color===color?{...x,quantity:Math.max(0,Math.min(x.product.stock,x.quantity+delta))}:x).filter(x=>x.quantity>0));
 const removeItem=(id:string,size:string,color:string)=>setItems(old=>old.filter(x=>!(x.product.id===id&&x.size===size&&x.color===color)));
 const value=useMemo(()=>({items,totalItems:items.reduce((s,x)=>s+x.quantity,0),total:items.reduce((s,x)=>s+x.product.price*x.quantity,0),isOpen,openCart:()=>setOpen(true),closeCart:()=>setOpen(false),addItem,changeQuantity,removeItem}),[items,isOpen]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart debe utilizarse dentro de CartProvider");return value;}
