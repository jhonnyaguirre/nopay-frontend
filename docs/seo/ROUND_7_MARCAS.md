# Ronda 7 - Marcas

Fecha: 2026-10-29. Solo copia shadow. Intencion: registro de marcas Ecuador.

## Resultado y motivo

Nuevo layout servidor de /Servicios/Marcas aplica valores exactos de METADATA_MATRIX: titulo absoluto, descripcion prudente, canonical https://nopaylegal.com/Servicios/Marcas, OG/Twitter coherentes y robots index/follow. Amplia union tipada del helper compartido para admitir esta ruta; no cambia su comportamiento.

Script application/ld+json con Service #service, nombre/tipo Registro de marcas, URL canonical, provider #organization compartido y Country Ecuador. BreadcrumbList #breadcrumb: Inicio, Servicios, Registro de marcas; URLs absolutas y posiciones 1-3. Organization/WebSite de raiz se referencian sin redefinirlos. No se agrega SENADI al grafo ni se afirma afiliacion; solo es autoridad del tramite en contexto existente. Sin garantias, ofertas, ratings, rese?as, FAQ o SearchAction nuevos.

Layout devuelve script invisible y children sin wrappers visuales. No se edita ningun page.tsx, componente, copy, estilo, imagen, formulario, ruta, precio o flujo.

## Archivos exactos cambiados

- src/app/Servicios/Marcas/layout.tsx (nuevo): Metadata API y grafo servidor.
- src/lib/seo/config.ts: admite ruta Marcas en union de publicPageMetadata.
- docs/seo/SEO_MASTER_AUDIT.md: estado y limites R7.
- docs/seo/ROUTE_INDEXABILITY_MATRIX.md: landing y herencia descendiente.
- docs/seo/FACTS_VERIFIED.md: evidencia local F32-F34.
- docs/seo/METADATA_MATRIX.md: fila implementada y concurrencia.
- docs/seo/ENTITY_STRATEGY.md: proveedor compartido y ausencia de afiliacion.
- docs/seo/STRUCTURED_DATA_MATRIX.md: nodos y limites del grafo.
- docs/seo/HUMAN_REVIEW_REQUIRED.md: continuidad H01-H15 y nuevo H16.
- docs/seo/ROUND_7_MARCAS.md (nuevo): cierre de ronda.

## Evidencia y validacion

TypeScript: node node_modules/typescript/bin/tsc --noEmit --incremental false PASS. Evaluacion aislada con TypeScript transpileModule y VM sin importar modulos de negocio: PASS para titulo/descripcion exactos, canonical, OG/Twitter, index/follow, JSON valido, Service y provider, Ecuador, IDs, breadcrumbs 1-3 y children por identidad. No nuevos tipos prohibidos ni relacion SENADI en grafo.

Hashes SHA-256 comparados antes/despues, PASS:

- src/app/Servicios/Marcas/page.tsx: 405d54ef5aea56781e0e466f415df11fafc6e40edec825cb7c19a4008004603e
- src/app/Servicios/Marcas/RegistroMarca/page.tsx: ffaf446dfaf5cb053e8b82172f8f01ecc7e67ad5a88d916c5cae139818faf28e
- src/app/Servicios/Marcas/MarcasDashboard/page.tsx: 8626e5a68b052b44a392998717eff737588e5d8470e301329f100c7c7e47aed4

La primera comprobacion aislada fallo por codificacion del texto esperado en la tuberia PowerShell; se repitio usando escapes Unicode y paso sobre valores finales. Se corrigieron tambien sustituciones iniciales incompletas del layout antes de validar.

Sin build para evitar cargar entorno o modulos operativos. Feedback del runner acredita build/BODY/allowlist R6, no R7. No Git, instalacion, lectura de .env/credenciales ni acciones en Search Console/Bing/GBP/IndexNow.

## REVIEW y riesgo restante

H04/H05/H16: LegalService/Offer/FAQ/breadcrumb y claims de Marcas conservados completos, sin validar ni copiar a nuevo grafo. H01/H02 identidad/contactos siguen abiertos. H06 requiere HTML inicial/hidratado y HTTP de produccion: next/head puede competir con Metadata API; schema viejo puede duplicar semantica. No se afirma unicidad de etiquetas, grafo global corregido, indexacion ni resultados enriquecidos. H08: RegistroMarca y MarcasDashboard heredan layout/canonical/schema; no se altera su politica ni se resuelve alcance operativo. REVIEW significa documentar y no modificar.
