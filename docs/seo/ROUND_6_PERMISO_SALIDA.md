# ROUND 6 - Permiso salida

Fecha: 2026-10-29. Solo SEO invisible en copia shadow; sin Git.

## Archivos exactos cambiados y razon

- src/app/Servicios/PermisoSalida/layout.tsx (nuevo): Metadata API con valores de matriz y script JSON-LD servidor Service/BreadcrumbList; fragmento sin contenedor visible y children intacto.
- src/lib/seo/config.ts: agrega exclusivamente /Servicios/PermisoSalida a la union tipada del helper; logica comun intacta.
- docs/seo/SEO_MASTER_AUDIT.md: avance parcial A02/A08 y enlace a cierre.
- docs/seo/ROUTE_INDEXABILITY_MATRIX.md: estado de landing y riesgo de herencia a subrutas H08.
- docs/seo/FACTS_VERIFIED.md: evidencia F29-F31 y limites del feedback R5.
- docs/seo/METADATA_MATRIX.md: fila implementada y concurrencia pendiente.
- docs/seo/ENTITY_STRATEGY.md: proveedor comun y ausencia de nuevas afirmaciones.
- docs/seo/STRUCTURED_DATA_MATRIX.md: nodos, IDs y schema antiguo conservado.
- docs/seo/HUMAN_REVIEW_REQUIRED.md: H13-H15 y continuidad H01-H12/H06/H08.
- docs/seo/ROUND_6_PERMISO_SALIDA.md (nuevo): este cierre.

## Resultado y evidencia

Titulo: Permiso de salida de menores en Ecuador (separador punto medio) NoPay; valor exacto con acentos en fuente y METADATA_MATRIX. Descripcion exacta de matriz. Canonical y OG URL: https://nopaylegal.com/Servicios/PermisoSalida. OG/Twitter comparten titulo/descripcion; twitter summary; robots index/follow. Sin nuevas imagenes, dimensiones, keywords o etiquetas IA.

Service #service: nombre/tipo Permiso de salida del pais para menores de edad; URL propia; provider https://nopaylegal.com/#organization; Country Ecuador. Breadcrumb #breadcrumb: Inicio, Servicios, Permiso de salida de menores con URLs absolutas y posiciones 1-3. No se redefine Organization/WebSite existentes en raiz. Sin ofertas, reviews, ratings, SearchAction o FAQ nuevos; serializacion escapa <.

- TypeScript: node node_modules/typescript/bin/tsc --noEmit --incremental false --pretty false: PASS.
- Evaluacion aislada mediante TypeScript transpileModule y vm sin arrancar Next: PASS para valores exactos, canonical/OG, Twitter, robots, JSON parseable, nodos/IDs/provider y posiciones/URLs de breadcrumb; ausencia de tipos prohibidos nuevos.
- SHA-256 previo/posterior: PASS para page.tsx de landing y las cuatro paginas descendientes (EditarPermisoDialog, PermisoSalidaDiagnostico, PermisoSalidaProceso, PermisosSalidaDashboard). Children conserva identidad; solo script invisible se agrega.
- La primera prueba detecto sustituciones con acentos no aplicadas por codificacion del pipe PowerShell al copiar el patron R5. Se corrigio el nuevo archivo con apply_patch y se repitieron aserciones con escapes Unicode: PASS. No quedaron textos de Impugnacion en el nuevo layout.
- No build, navegador ni validadores externos R6: evitar carga de entorno/modulos operativos. Runner feedback actual acredita build/BODY/allowlist PASS de R5 solamente.

## REVIEW y riesgo restante

H01-H15 abiertos. Pagina cliente completa preservada, incluidos next/head, LegalService con Offer InStock, FAQ, breadcrumb y sr-only. No se modifica ningun claim REVIEW ni se lo incorpora al nuevo grafo. H13-H15 documentan estadisticas, plazos, garantias, determinacion juridica, seguridad, profesionales, automatizacion e identidad. No se afirma grafo limpio ni una sola etiqueta efectiva.

H06 pendiente: HTML inicial/hidratado, canonical efectivo, HTTP/cabeceras, activos y robots/CDN/WAF. H08: layout y schema se heredan por las cuatro subrutas; pueden emitir canonical de landing y robots index/follow. La politica operativa sigue pendiente, sin aplicar noindex ni cambiar flujos en esta ronda. Esto limita el aislamiento de la metadata a la landing y requiere resolver alcance en otra ronda autorizada.

Sin cambios de copy, componentes existentes, estilos, animaciones, formularios, botones, imagenes, rutas, APIs, auth, backend, BD, pagos, precios o diagnosticos. Sin dependencias nuevas, archivos de entorno o credenciales. Sin acciones Search Console/Bing/GBP/IndexNow. Sin acceso al proyecto real ni Git. No se acredita indexacion, ranking o resultados enriquecidos.
