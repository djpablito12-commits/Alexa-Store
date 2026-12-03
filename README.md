# ALEXA — Tienda de moda femenina
Rediseño visual con Next.js App Router + TypeScript. Incluye portada, páginas por categoría, búsqueda, filtros y carrito lateral compartido.

## Ejecutar
1. Abrir esta carpeta en Visual Studio Code.
2. En la terminal ejecutar `npm install`.
3. Ejecutar `npm run dev`.
4. Abrir http://localhost:3000.

## Rutas
- `/` inicio.
- `/categoria/deportiva`
- `/categoria/elegante-sport`
- `/categoria/invierno`
- `/categoria/verano`
- `/producto/[slug]` detalle de cada producto, con selección de talle, color y cantidad.
- `/ofertas`
- `/buscar?q=top`
- `/admin` (maqueta, no publicar como administración hasta añadir autenticación).

## Datos
Los productos actuales son de demostración. Reemplazar las fotos, descripciones, precios y stock con datos reales antes de vender. El carrito funciona en memoria mientras el usuario navega por la web y prepara el pedido de WhatsApp. En esta etapa aún no descuenta stock ni guarda pedidos en Supabase.

## WhatsApp
El número de destino está configurado como `5493424863875` en `.env.example`; copiar a `.env.local` si se desea configurarlo mediante variable de entorno.

## Próxima etapa
Conectar Supabase, crear login real de administrador, CRUD de productos, imágenes, variantes, stock, promociones, temporadas y pedidos. Configurar RLS antes de publicar el panel.

## V4
Carrusel principal, logo transparente, 16 productos de demostración, talles S–XXL, WhatsApp flotante y redes sociales. Los productos, precios, stock y fotografías son ilustrativos: verificar antes de publicar. Configurar NEXT_PUBLIC_INSTAGRAM_URL y NEXT_PUBLIC_FACEBOOK_URL en .env.local o Vercel para activar los iconos. Las imágenes externas requieren conexión a Internet.
