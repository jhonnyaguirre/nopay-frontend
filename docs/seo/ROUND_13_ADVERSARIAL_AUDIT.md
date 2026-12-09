# ROUND 13 - Auditoria adversarial

Fecha: 2026-10-29. Exclusivamente copia shadow. Sin Git, lectura de entorno/credenciales, instalaciones, cambios de dependencias ni acciones externas.

## Resultado

No se modifica codigo de aplicacion: las comprobaciones de indexabilidad autorizada pasan y los conflictos restantes afectan REVIEW o componentes/BODY protegidos. Se corrige documentacion desactualizada del inventario y se registra evidencia actual; esto no resuelve los problemas de produccion pendientes.

## Hallazgos y evidencia

| Comprobacion | Resultado local | Accion / limite |
| --- | --- | --- |
| Noindex accidental en seis propietarias | Ninguno en Metadata API evaluada: index/follow, canonical absoluto propio, OG.url igual a canonical y titulos OG/Twitter iguales a title.absolute | Sin cambios; no prueba cabeceras ni HTML efectivo |
| Pantallas privadas/utilitarias | 38 de 63 paginas cubiertas por 22 layouts R9; robots generico y Googlebot index:false, follow:true; canonical null | Ninguna en sitemap; layouts/guards intactos. Noindex no acredita seguridad |
| Sitemap | 18 URLs unicas en host canonico, cada una corresponde a page.tsx; incluye seis propietarias, excluye AsesoriaLegal y las 38 noindex; sin lastModified artificial | Diez pertenencias REVIEW preservadas H03/H07; no se declara sitemap global saneado |
| Canonical heredado | 18 rutas conservan canonical raiz en fuente: 17 paginas sin override y la redireccion AsesoriaLegal | H02/H03/H07 y H06; no modificar REVIEW ni redirect. No afirmar que redireccion emita una landing indexable |
| Fuentes metadata concurrentes | next/head en HomePageClient y cuatro page.tsx de servicio; Metadata API en servidor | Componentes/BODY protegidos; no retirar ni asumir duplicacion efectiva sin HTML inicial/hidratado H06 |
| Schema contradictorio/duplicado | Organization compartida por @id pero con definiciones y datos heredados; logo www y perfiles/contactos REVIEW; LegalService/Offer/AggregateOffer/FAQ cliente conservados | H01/H02/H04/H05/H09-H17: documentar y no modificar |
| Schema de landing en rutas operativas | Service/BreadcrumbList de Marcas/Permiso heredado en seis descendientes noindex | H06; noindex no elimina schema. No mover scripts ni tocar estructura renderizada |
| Grafo minimo | Cuatro Service evaluados: provider #organization, URL y ultimo breadcrumb iguales al canonical; posiciones 1-3 | Sin nuevos hechos, Offer, Review, AggregateRating o SearchAction |
| Robots | Sitemap absoluto correcto; allow / por * y OAI-SearchBot; sin disallow | No bloquear lectura de noindex. Acceso CDN/WAF pendiente H06 |
| Inventario documental | Filas de Servicios, SAS, Marcas y Permiso describian estado anterior; AsesoriaLegal figuraba aun en sitemap | Corregidas las filas; anotada vigencia del inventario y caracter historico de registros anteriores |

## Canonical raiz heredado: rutas exactas

/aliados-legales, /contacto, /deleteCuenta, /politica-cookies, /politicas, /politicas-envio-entrega, /politicas-privacidad, /SeguridadDatos, /Servicios/AsesoriaLegal (redirect), /Servicios/ConstitucionEmpresasPage, /Servicios/DocumentosLegales, /Servicios/Inmuebles, /Servicios/landingActivos, /Servicios/Matriculacion, /Servicios/PropiedadIntelectual, /Servicios/TramitesMigratorios, /terminos-condiciones y /terms.

Las diez entradas REVIEW del sitemap son ConstitucionEmpresasPage, DocumentosLegales, Matriculacion, PropiedadIntelectual, TramitesMigratorios e Inmuebles bajo /Servicios, mas /SeguridadDatos, /terminos-condiciones, /politicas-privacidad y /politicas-envio-entrega. Contacto y guia son las dos entradas adicionales con condiciones humanas H02/H05, no aprobaciones nuevas.

## Verificacion y limites

Evaluacion aislada con TypeScript instalado y VM de config, structured-data, sitemap y robots; expresiones metadata extraidas por AST de paginas/layouts, sin importar clientes, auth, pagos, diagnosticos ni servicios. Inventario completo de paginas y ancestros: PASS 63/6/38/18. La superposicion de objetos metadata es un analisis estatico limitado a campos auditados; no sustituye el resolvedor ni renderizado de Next. Los overrides privados de robots y alternates se comprobaron explicitamente. Busqueda en src: cinco imports next/head, tres logos schema con www, sin SearchAction/AggregateRating ni tipo Review detectados; ofertas heredadas intactas.

SHA-256 antes/despues: todos los archivos src/public y configuraciones inventariadas permanecen identicos, sin altas ni bajas. Esto incluye paginas, BODY, clientes, estilos, imagenes, APIs y flujos. Sin comparacion visual por navegador. No se ejecuta build ni prueba funcional porque solo cambia Markdown; feedback recibido de R12 reporta build/BODY/allowlist PASS, sin atribuirlo a R13. Scratch permitido tmp/round13-before.json, tmp/round13-validation.json y tmp/round13-preservation.json es desechable, no entregable ni dependencia de produccion.

## Archivos exactos cambiados y razon

- docs/seo/ROUND_13_ADVERSARIAL_AUDIT.md: cierre, hallazgos, evidencia y limites de esta ronda.
- docs/seo/SEO_MASTER_AUDIT.md: estado vigente y referencia al cierre.
- docs/seo/ROUTE_INDEXABILITY_MATRIX.md: corregir filas obsoletas y registrar cobertura 63/6/38/18.
- docs/seo/FACTS_VERIFIED.md: F50-F52, evidencia local actual y limites.
- docs/seo/METADATA_MATRIX.md: herencia y fuentes concurrentes comprobadas.
- docs/seo/ENTITY_STRATEGY.md: consolidacion parcial y datos REVIEW preservados.
- docs/seo/STRUCTURED_DATA_MATRIX.md: grafo minimo comprobado y duplicaciones pendientes.
- docs/seo/HUMAN_REVIEW_REQUIRED.md: pendientes concretos sin resolver ni modificar datos REVIEW.

## REVIEW y riesgo restante

H01-H07/H09-H17 siguen abiertos; H08 conserva solo el alcance noindex resuelto R9. No se corrigen hechos empresariales, contactos, perfiles, sede, ofertas, FAQ, claims ni politica de rutas ambiguas. Quedan canonical raiz heredado, diez pertenencias REVIEW de sitemap, fuentes concurrentes y schema duplicado/heredado. Pendiente H06: HTTP, redirects, X-Robots-Tag, HTML inicial/hidratado, robots/sitemap desplegados y acceso CDN/WAF. No se acredita indexacion, rankings ni elegibilidad enriquecida. No se realizan acciones Search Console, Bing, GBP o IndexNow.
