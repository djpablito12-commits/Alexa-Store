import {ProductGrid} from "@/components/products/ProductGrid";
import {demoProducts} from "@/data/products";
export default function OffersPage(){return <main><div className="page-intro"><span className="eyebrow">Beneficios especiales</span><h1>Ofertas ALEXA</h1><p>Promociones y oportunidades de temporada.</p></div><section className="section"><div className="section-heading"><span>Selección especial</span><h2>Prendas destacadas</h2></div><ProductGrid products={demoProducts.filter(p=>p.tag==="Favorito"||p.tag==="Temporada"||p.tag==="Últimas unidades")}/></section></main>}
