"use client";
import {createClient} from '@supabase/supabase-js';
import {useEffect,useState} from 'react';
import type {Product} from '@/types/product';
export const db=process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY):null;
export function useCatalog(){const [products,setProducts]=useState<Product[]>([]);useEffect(()=>{if(!db)return;db.from('products').select('*').eq('active',true).then(({data})=>setProducts((data||[]).map(r=>({...r.payload,id:r.id,stock:r.stock}))));},[]);return products;}
