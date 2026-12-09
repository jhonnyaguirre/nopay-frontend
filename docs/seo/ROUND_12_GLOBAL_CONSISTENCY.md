# ROUND 12 - Consistencia global

Fecha: 2026-10-29. Copia shadow exclusivamente; sin Git, credenciales, instalaciones ni acciones externas.

## Resultado

Las seis rutas propietarias conservan sus intenciones, titulos absolutos y descripciones existentes. Comprobacion aislada: canonical absoluto bajo https://nopaylegal.com = OG.url; title = OG.title = Twitter.title y description = OG.description = Twitter.description. Robots index/follow. No cambios de slugs, DNS o redirects.

Se corrige una inconsistencia comprobable: logo.png mide 373 x 383 segun su cabecera PNG local, frente a 1200 x 630 declarados en raiz. SOCIAL_IMAGE centraliza URL absoluta, dimensiones y alt existentes. Raiz la consume y usa Twitter summary; helper la incluye explicitamente en OG/Twitter para las seis propietarias. Asi no depende de herencia de imagen al reemplazar objetos metadata sociales. No se edita ningun activo.

## Auditoria global y limites

| Area | Resultado en fuente | Pendiente |
| --- | --- | --- |
| Title / description | Seis propietarias coherentes por intencion | next/head cliente concurrente y metadata generica heredada fuera de cobertura; no se tocan componentes ni claims REVIEW |
| Canonical | Seis absolutos propios; 38 pantallas noindex con canonical null | Canonical raiz heredable en otras rutas; REVIEW no autoriza decidir su destino |
| OG / Twitter | Seis propietarias con texto coherente e imagen explicita; raiz corrige dimensiones/card | Guia conserva OG article/texto divergente, dimensiones antiguas y Twitter heredado; next/head antiguos y posibles activos ausentes quedan H05/H06 |
| Robots | * y OAI-SearchBot allow /; noindex generico y Googlebot de R9 conservados | Acceso CDN/WAF y X-Robots-Tag reales H06 |
| Sitemap | 18 URLs unicas canonicas, seis propietarias incluidas; sin lastModified artificial ni AsesoriaLegal | Diez pertenencias REVIEW sin decision nueva; no se cambia frecuencia/prioridad |
| Entidad | IDs compartidos Organization/WebSite; provider y breadcrumbs de cuatro Service coinciden con canonicals | Organization/LegalService/FAQ heredados, contactos/perfiles/afiliaciones y seis subrutas noindex con schema heredado |

Las 63 paginas de la matriz se distribuyen en seis propietarias, 38 PRIVATE/UTILITY R9, una redireccion y 18 restantes. Esta auditoria no convierte las restantes en candidatas aprobadas ni levanta REVIEW. Contacto y guia mantienen propuestas pendientes de condiciones humanas. No se declara unicidad de etiquetas ni grafo global limpio.

## Archivos exactos cambiados

- src/lib/seo/config.ts: SOCIAL_IMAGE y emision explicita OG/Twitter.
- src/app/layout.tsx: importar SOCIAL_IMAGE, corregir dimensiones y card social. Ningun JSX ni JSON-LD alterado.
- docs/seo/ROUND_12_GLOBAL_CONSISTENCY.md: nuevo cierre y evidencia.
- docs/seo/SEO_MASTER_AUDIT.md: estado global y limites A01/A02/A08/A11.
- docs/seo/METADATA_MATRIX.md: imagen y cobertura vigente.
- docs/seo/ROUTE_INDEXABILITY_MATRIX.md: cobertura y politicas preservadas.
- docs/seo/FACTS_VERIFIED.md: F47-F49, evidencia local.
- docs/seo/ENTITY_STRATEGY.md: relaciones conservadas y limites.
- docs/seo/STRUCTURED_DATA_MATRIX.md: comprobacion de provider/breadcrumb sin editar schema.
- docs/seo/HUMAN_REVIEW_REQUIRED.md: pendientes explicitos sin modificar REVIEW.

## Evidencia

- Evaluacion aislada mediante TypeScript/VM: PASS para las seis metadata, URL de imagen, dimensiones, OG/Twitter, sitemap, robots y helper privado. Solo modulos SEO puros; sin cargar clientes ni flujos.
- Service/BreadcrumbList: PASS para provider #organization y URL final igual a canonical en cuatro servicios.
- node node_modules/typescript/bin/tsc --noEmit --incremental false: PASS, exit 0. Sin instalar dependencias.
- SHA-256 respecto a instantanea previa: solo dos archivos src cambiados, los declarados arriba; paginas, clientes, estilos, APIs, flujos, public y configuraciones inventariadas intactos. Comparacion literal desde viewport hasta fin de layout raiz: PASS, incluido JSX y ambos esquemas completos.
- Scratch permitido tmp/round12-before.json y tmp/round12-validation.json: evidencia disposable, no entregables ni dependencia de produccion.
- Sin build R12 para evitar carga de entorno/modulos operativos; feedback recibido reporta build/BODY/allowlist PASS de R11 exclusivamente. Sin inspeccion HTTP/HTML ni validadores externos.

## REVIEW y riesgo restante

H01-H07 y H09-H17 siguen abiertos; H08 conserva solo la resolucion parcial R9. No se borran ni corrigen identidad, contactos, direccion, afiliaciones, ofertas, FAQ, claims juridicos ni contenido visible. Las fuentes concurrentes next/head pueden contradecir Metadata API; guia/contacto y rutas REVIEW mantienen configuracion heredada o divergente. La dimension comprobada localmente no demuestra disponibilidad HTTP ni resultado visual de una tarjeta social externa.

Falta validacion de HTML inicial/hidratado, headers, robots/sitemap desplegados, acceso de rastreadores y respuesta del activo. No se acredita indexacion, rankings, resultados enriquecidos o citacion. No se realizaron acciones Search Console, Bing, GBP ni IndexNow. El sitio conserva sus archivos visuales y BODY; no se hizo comparacion visual en navegador.
