# ROUND 5 - Impugnacion

Fecha: 2026-10-29. Solo copia shadow; alcance SEO invisible de /Servicios/Impugnacion. Sin Git.

## Archivos exactos cambiados y razon

- src/app/Servicios/Impugnacion/layout.tsx: Metadata API con valores prudentes de matriz, titulo absoluto, canonical propio, OG/Twitter y robots. Script JSON-LD servidor Service + BreadcrumbList; fragmento sin contenedor visual, children conservado.
- src/lib/seo/config.ts: amplia union tipada de rutas del helper para Impugnacion; logica y valores de inicio/catalogo intactos.
- docs/seo/SEO_MASTER_AUDIT.md: avance parcial A02/A08 y cierre R5.
- docs/seo/ROUTE_INDEXABILITY_MATRIX.md: estado local de la ruta, sin cambiar otras politicas.
- docs/seo/FACTS_VERIFIED.md: evidencia F26-F28 y limites.
- docs/seo/METADATA_MATRIX.md: distingue fila implementada y metadata concurrente pendiente.
- docs/seo/ENTITY_STRATEGY.md: proveedor compartido y limites del grafo.
- docs/seo/STRUCTURED_DATA_MATRIX.md: IDs, propiedades y coexistencia con schema antiguo.
- docs/seo/HUMAN_REVIEW_REQUIRED.md: H09-H12 para claims existentes; H01-H08 abiertos.
- docs/seo/ROUND_5_IMPUGNACION.md: este cierre.

## Resultado

Title: Impugnar multas en Ecuador · NoPay. Descripcion: Conoce el servicio de NoPay para la impugnación de multas de tránsito en Ecuador y la información disponible para iniciar tu solicitud. Canonical y OG URL: https://nopaylegal.com/Servicios/Impugnacion. Twitter summary; sin nuevas imagenes ni dimensiones. Se reemplaza metadata local antigua de layout, no texto visible ni datos REVIEW cliente.

Service #service tiene nombre/tipo Impugnacion de multas de transito, URL propia, provider https://nopaylegal.com/#organization y areaServed Country Ecuador. No necesita nueva Organization/WebSite: usa entidad raiz existente. Breadcrumb #breadcrumb: Inicio, Servicios, Impugnacion de multas, URLs absolutas y posiciones 1-3. Serializacion escapa <. No Offer, AggregateRating, Review, SearchAction, FAQ ni claims nuevos.

## Evidencia

- node node_modules/typescript/bin/tsc --noEmit --incremental false --pretty false: PASS.
- Evaluacion aislada con TypeScript transpileModule y vm, sin arrancar Next: PASS para titulo absoluto, canonical, OG/Twitter, robots, JSON parseable, tipos, IDs, provider y posiciones/destino breadcrumb; ausencia de tipos prohibidos nuevos.
- Comparacion binaria de page.tsx contra instantanea previa: PASS; devuelve el mismo children por identidad, con unicamente script invisible agregado en layout. Sin cambios en copy, componentes, estilos, animaciones, formularios, botones o imagenes.
- La primera asercion aislada fallo por codificacion del pipe PowerShell (punto medio esperado convertido en ?); repetida con escape Unicode y codificacion explicita: PASS. No hubo defecto del titulo fuente.
- No build, navegador, produccion ni validadores externos en R5. El feedback de runner R4 reporta build, BODY y allowlist PASS solo para R4.

## REVIEW y riesgo restante

Claims H09-H12 se documentan sin editar: estadisticas, satisfaccion, plazos, condiciones de cobro, eficacia juridica, seguridad, tecnologia, revision profesional, agencias y afiliaciones. El next/head cliente, su FAQ y LegalService sin ID quedan intactos por restricciones de componentes y REVIEW. Pueden competir con Metadata API y duplicar semantica del Service nuevo; no se afirma consolidacion completa. El grafo servidor nuevo es minimo y no valida los claims heredados.

H06 pendiente: HTML inicial/hidratado, canonical efectivo unico, HTTP/cabeceras, robots/CDN/WAF y comportamiento de fuentes heredadas. Metadatos globales no sustituidos pueden heredarse. No se acredita indexacion, ranking ni resultados enriquecidos. No cambios de rutas, sitemap, robots, dependencias, APIs, auth, backend, precios, diagnosticos o flujos. No archivos de entorno ni credenciales. No acciones Search Console/Bing/GBP/IndexNow ni cambios al proyecto real.
