"use client";
import {useCatalog} from "@/lib/catalog";
import {useMemo,useState} from "react";
import {ProductGrid} from "@/components/products/ProductGrid";

export default function SearchPage(){ const demoProducts=useCatalog();
 const [q,setQ]=useState("");
 const list=useMemo(()=>demoProducts.filter(p=>`${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase())),[q,demoProducts]);
 return <main><div className="page-intro"><span className="eyebrow">Encontrá tu próximo look</span><h1>Buscar productos</h1><p>Explorá el catálogo de ALEXA.</p></div><section className="section"><div className="catalog-toolbar"><input style={{flex:1}} value={q} onChange={e=>setQ(e.target.value)} placeholder="¿Qué estás buscando?"/><span className="result-count">{list.length} resultados</span></div><ProductGrid products={list}/></section></main>
}
