export type Product={id:string;name:string;slug:string;category:string;categorySlug:string;price:number;stock:number;image:string;tag?:string;sizes:string[];colors:string[]};
export type ManagedProduct=Product & {cost?:number;description?:string;guide?:string;video?:string;images?:string[]};
