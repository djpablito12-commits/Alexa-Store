"use client";
import {useCatalog} from "@/lib/catalog";
import {useMemo,useState} from "react";
import {useParams} from "next/navigation";
import {ProductGrid} from "@/components/products/ProductGrid";
import {categories} from "@/data/products";

export default function CategoryPage(){ const demoProducts=useCatalog();
 const params=useParams<{slug:string}>();const category=categories.find(c=>c.slug===params.slug);
 const [search,setSearch]=useState("");const [size,setSize]=useState("todos");const [color,setColor]=useState("todos");const [sort,setSort]=useState("relevance");
 const filtered=useMemo(()=>{let list=demoProducts.filter(p=>p.categorySlug===params.slug);if(search)list=list.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));if(size!=="todos")list=list.filter(p=>p.sizes.includes(size));if(color!=="todos")list=list.filter(p=>p.colors.includes(color));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);return list},[params.slug,search,size,color,sort,demoProducts]);
 if(!category)return <main className="section"><h1>Categoría no encontrada</h1></main>;
 return <main><div className="page-intro"><span className="eyebrow">Colección ALEXA</span><h1>{category.name}</h1><p>{category.description}</p></div><section className="section"><div className="catalog-toolbar"><div className="catalog-filters"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar en esta categoría..."/><select value={size} onChange={e=>setSize(e.target.value)}><option value="todos">Todos los talles</option>{["S","M","L","XL","XXL"].map(x=><option key={x}>{x}</option>)}</select><select value={color} onChange={e=>setColor(e.target.value)}><option value="todos">Todos los colores</option>{["Negro","Bordó","Beige","Crudo","Marfil","Blanco","Rosa"].map(x=><option key={x}>{x}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="relevance">Ordenar por relevancia</option><option value="low">Menor precio</option><option value="high">Mayor precio</option></select></div><span className="result-count">{filtered.length} productos</span></div><ProductGrid products={filtered}/></section></main>;
}
