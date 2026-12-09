# ROUND 4 - Home y /Servicios

Fecha: 2026-10-29. Solo copia shadow. Consolidacion parcial por restricciones explicitas de componentes y REVIEW; no se declara saneamiento completo.

## Archivos exactos cambiados y razon

| Archivo | Cambio |
| --- | --- |
| src/lib/seo/config.ts | Exporta IDs tecnicos estables Organization/WebSite junto al dominio. Helper metadata intacto. |
| src/app/layout.tsx | IDs en entidades existentes, publisher de WebSite y URL raiz con barra. JSX y campos REVIEW intactos. |
| src/app/head.tsx | Organization ID y URL canonica de entidad; perfiles/logo heredados intactos. |
| src/app/(public)/head.tsx | Retira etiquetas title/meta/link que compiten con Metadata API. IDs, URL principal de Organization/WebSite y publisher; preserva datos REVIEW, FAQ y SearchAction. |
| src/app/Servicios/head.tsx | Organization ID y URL canonica, provider con mismo ID y URL; breadcrumb con ID y URLs canonicas. Conserva cuatro bloques y FAQ. |
| docs/seo/SEO_MASTER_AUDIT.md | Estado parcial A02/A08 y cierre R4. |
| docs/seo/ROUTE_INDEXABILITY_MATRIX.md | Estado vigente de ambas rutas sin cambiar politicas. |
| docs/seo/FACTS_VERIFIED.md | Evidencia F23-F25 y limites. |
| docs/seo/METADATA_MATRIX.md | Distingue metadata servidor vigente y fuentes pendientes. |
| docs/seo/ENTITY_STRATEGY.md | IDs implementados frente a grafo completo pendiente. |
| docs/seo/STRUCTURED_DATA_MATRIX.md | Alcance tecnico implementado y schema REVIEW preservado. |
| docs/seo/HUMAN_REVIEW_REQUIRED.md | Mantiene H01-H08 abiertos, explica limites. |
| docs/seo/ROUND_4_HOME_SERVICIOS.md | Este cierre y lista exacta. |

Home mantiene title NoPay LegalTech Ecuador y canonical https://nopaylegal.com/. Hub mantiene Servicios legales digitales en Ecuador ? NoPay y canonical https://nopaylegal.com/Servicios. OG/Twitter conservan los mismos titulos/descripciones y OG URL = canonical. No se cambian paginas ni clientes; /Servicios mantiene exactamente su funcion que retorna ServiciosPageClient. No se agregan keywords, claims, ofertas, ratings, reviews, SearchAction o tags IA.

## Evidencia y validacion

- TypeScript sin emision: node node_modules/typescript/bin/tsc --noEmit --incremental false --pretty false, PASS.
- Ejecucion aislada con transpileModule/vm de config, paginas metadata y heads: PASS. Sin arrancar Next ni cargar modulos operativos; imports de clientes sustituidos en la comprobacion aislada.
- Instantanea previa y comparacion: Home page, Servicios page, HomePageClient y ServiciosPageClient byte a byte identicos; JSX de retorno del layout raiz identico.
- Comprobacion aislada: IDs Organization compartidos en tres heads, provider consistente, WebSite/publisher coherentes y breadcrumb Inicio/Servicios con URLs canonicas. JSON-LD parseable; hub conserva cuatro scripts y Home head sus tres entidades.
- Comparacion exacta de JSON: sameAs, contactPoint, FAQ y SearchAction en heads preservados. No cambia schema de cliente. Ninguna etiqueta title/meta/link queda en el head de Home.
- No build: puede cargar entorno y modulos de aplicacion, fuera de esta validacion aislada. No navegador ni comprobacion visual por captura. La preservacion de apariencia se sustenta en archivos de paginas/clientes identicos y JSX raiz conservado.

## REVIEW y riesgo restante

H01 identidad y Softcorp, H02 contactos/perfiles/direccion, H03 rutas ambiguas, H04 ofertas, H05 contenido juridico/schema, H06 despliegue, H07 documentos y H08 pantallas operativas siguen abiertos. No se modifican esos datos. Se preservan SearchAction heredados por restriccion REVIEW; no existe evidencia de busqueda funcional. Los logos heredados con www y consultas de optimizacion no se sustituyen por activos no validados.

HomePageClient contiene next/head y entidades sin ID; las reglas de no modificar componentes y REVIEW impiden consolidarlos en esta ronda. Los heads heredados requieren confirmar emision real; evaluarlos aisladamente no demuestra que Next los incluya. No se agrega otro grafo para compensar fuentes no verificadas. Canonical raiz heredable en otras rutas persiste. Consolidacion completa de metadata y entidades queda pendiente de resolver estas restricciones y validar HTML inicial/hidratado, HTTP, activos y CDN/WAF. No se cambia politica de indexabilidad, robots ni sitemap.

No Git, archivos de entorno, credenciales, instalaciones, dependencias, rutas, estilos, copy, imagenes, APIs, auth, backend, pagos ni flujos. No despliegue ni acciones en Search Console/Bing/GBP/IndexNow. Ninguna afirmacion de ranking o indexacion real.
