# SEO MASTER AUDIT — NoPay LegalTech

Fecha: 2026-10-29. Ronda 1: auditoría consolidada de la copia shadow. Estado: documentación creada; ninguna corrección de aplicación ejecutada.

## Alcance y método

Inspección estática de las 63 páginas `src/app/**/page.tsx`, layouts, archivos head, robots, sitemap, referencias públicas de contacto y activos SEO. No se usó Git, no se leyeron credenciales, no se instalaron dependencias ni se ejecutaron flujos. Solo se escribieron los cuatro documentos de esta ronda en `docs/seo`.

Al comenzar faltaban SEO_MASTER_AUDIT.md, ROUTE_INDEXABILITY_MATRIX.md, FACTS_VERIFIED.md, METADATA_MATRIX.md, ENTITY_STRATEGY.md, STRUCTURED_DATA_MATRIX.md y HUMAN_REVIEW_REQUIRED.md. Sí existía `tmp/CODEX_SEO_FEEDBACK.md`: fija `https://nopaylegal.com` como dominio canónico. Los tres documentos auxiliares no solicitados no se crearon.

“Observado” significa presente en código, no HTML desplegado ni hecho comercial acreditado. No se consultó producción ni documentación web externa. No se verificaron HTTP, cabeceras, redirecciones de host, HTML renderizado, cobertura real o resultados enriquecidos. No se realizaron acciones en Search Console, Bing, GBP o IndexNow.

## Propiedad de intención

| Ruta exacta | Intención principal exclusiva |
| --- | --- |
| `/` | NoPay LegalTech / LegalTech Ecuador |
| `/Servicios` | servicios legales digitales Ecuador |
| `/Servicios/Impugnacion` | impugnar multas Ecuador |
| `/Servicios/PermisoSalida` | permiso salida menores Ecuador |
| `/Servicios/Marcas` | registro marcas Ecuador |
| `/Servicios/ConstitucionSAS` | constituir SAS Ecuador |

La guía debe cubrir intención informativa y remitir a los propietarios transaccionales. No se propone cambiar texto visible, rutas, slugs ni flujos. `/Servicios/ConstitucionEmpresasPage` no recibe la propiedad SAS por estar en el sitemap.

## Hallazgos priorizados

| ID / prioridad | Evidencia local | Hallazgo e impacto potencial | Tratamiento posterior; estado de esta ronda |
| --- | --- | --- | --- |
| A01 / alta | `src/app/layout.tsx:42,77`; inventario completo | Canonical raíz `/` e index/follow global; la mayoría de páginas carece de metadata local. Riesgo de canonical a inicio en otras páginas y de indexación de pantallas operativas. | Metadata por ruta y noindex de rutas operativas según matriz. Documentado, sin implementar. |
| A02 / alta | `src/app/(public)/page.tsx:7`; `(public)/head.tsx:13`; `(public)/HomePageClient.tsx:3,21`; `src/app/Servicios/head.tsx:13` | Metadata API, head heredado y next/head compiten; mezcla www/sin www y títulos divergentes. No se ha probado qué etiquetas llegan al HTML. | Consolidar en Metadata API/layouts solo metadata y dominio sin www en ronda autorizada; verificar SSR antes/después. |
| A03 / alta | `src/app/sitemap.ts`; `src/app/Servicios/AsesoriaLegal/page.tsx:4`; `ServiciosPageClient.tsx:94` | 18 URLs; falta SAS; aparece ruta AsesoriaLegal que redirige a Servicios. La antigua página de constitución sí aparece. | Proponer SAS y excluir redirección; revisar antigua constitución sin cambiarla (H03). |
| A04 / media | `src/app/sitemap.ts:7` y usos de `lastModified: now` | La fecha se calcula al ejecutar el generador y no acredita una modificación editorial. | Usar fecha comprobable o prescindir del campo; no inventar fechas. |
| A05 / alta | `src/app/layout.tsx:125-135`; `(public)/head.tsx:71-80` | Dos SearchAction apuntan a destinos distintos; no hay página `/buscar` en inventario ni consumo de búsqueda detectado en ServiciosPageClient. No se acredita una búsqueda funcional. | No conservar/publicar SearchAction sin evidencia; prohibido crear funcionalidad para justificarlo. Sin cambios. |
| A06 / alta REVIEW | `(public)/head.tsx:65`; `(public)/HomePageClient.tsx:58-108`; `resources/Footer.tsx:83-89,272` | Teléfono de apariencia placeholder, legalName, fundador, relación Softcorp y perfiles inconsistentes. Presencia en fuente no acredita identidad jurídica ni titularidad. | H01-H02: no propagar ni modificar estos datos en esta ronda. |
| A07 / alta REVIEW | `Servicios/Marcas/page.tsx:138`; `Servicios/PermisoSalida/page.tsx:395`; `Servicios/ConstitucionSAS/page.tsx:356` | Offer con InStock sin precio en Marcas/Permiso; AggregateOffer condicional a minPrice en SAS. Exactitud comercial no verificada. | H04: revisar schema comercial, sin tocar precios ni consultas. No añadir Offer, reseñas o puntuaciones. |
| A08 / media | `src/app/head.tsx:13`; `layout.tsx:104`; `Servicios/head.tsx:46`; páginas principales | Organization repetida sin @id común; Service/LegalService y FAQ distribuidos. BreadcrumbList existe en catálogo, Marcas, Permiso, SAS y guía; no detectado en Impugnacion. | Organización estable con @id, WebSite justificado, Service por servicio y BreadcrumbList fiel a jerarquía. Solo propuesta. |
| A09 / media REVIEW | `guia-legal-ecuador/page.tsx:186-285`; FAQ de head y servicios | Article, ItemList, FAQPage y LegalService requieren cotejo con contenido visible, alcance real y revisión jurídica. | H05: no reescribir contenido ni usar promesas legales como hechos verificados. |
| A10 / media | `src/app/robots.ts:8-30` | Permite `/` a * y agentes específicos; no nombra OAI-SearchBot. El comodín no contiene bloqueo de este agente. GPTBot se configura por separado. | No afirmar bloqueo ni exigir tags IA. Revisar robots desplegado/WAF antes de concluir accesibilidad; H06. |
| A11 / media | `layout.tsx:55-57`; `(public)/page.tsx:41-43`; `(public)/head.tsx:28`; activos públicos | logo.png declarado con tamaños 1200x630 y 800x600; dimensiones reales no comprobadas. home-og.jpg no aparece en inventario público. | Verificar dimensiones y respuesta HTTP; usar activo existente sin cambiar imágenes ni apariencia. |

## Modelo SEO propuesto, no aplicado

Preferir Metadata API y layouts exclusivamente de metadata para páginas cliente. Cada landing aprobada debe tener canonical propio absoluto bajo `https://nopaylegal.com`, título y descripción de su intención, OG/Twitter coherentes y una política robots explícita. No agregar afirmaciones comerciales nuevas ni meta tags especiales para IA. OAI-SearchBot se evalúa para ChatGPT Search; GPTBot es una política distinta. No se exige llms.txt.

Reutilizar una Organization verificable (`https://nopaylegal.com/#organization`) y WebSite (`https://nopaylegal.com/#website`) cuando estén justificados. Service debe referenciar al proveedor y URL de la landing; BreadcrumbList debe reflejar jerarquía real. Estos @id son propuesta técnica, no datos existentes. No inventar Offer, AggregateRating, Review, SearchAction, personas, direcciones, fechas o afiliaciones.

## Validación y cierre

La matriz enumera individualmente las 63 páginas, elimina segmentos de grupo solo al representar URL y conserva mayúsculas y parámetros dinámicos. Se contrastó pertenencia al sitemap y se identificó la redirección local de AsesoriaLegal. Búsqueda de metadata no encontró noindex explícito de página/layout en el conjunto auditado. La configuración no acredita protección de datos: auth y seguridad no se auditaron.

No procede build ni prueba funcional al cambiar solo Markdown. No se midieron rankings, CWV, cobertura ni apariencia por navegador. El código de aplicación quedó sin ediciones realizadas por esta ronda.

Archivos creados: `docs/seo/SEO_MASTER_AUDIT.md` (hallazgos y prioridades), `docs/seo/ROUTE_INDEXABILITY_MATRIX.md` (inventario y política propuesta), `docs/seo/FACTS_VERIFIED.md` (hechos locales y límites), `docs/seo/HUMAN_REVIEW_REQUIRED.md` (decisiones REVIEW sin tocar). Evidencia y riesgos se detallan en cada documento.

Riesgo restante: todos los problemas de implementación siguen presentes; faltan validación desplegada, aprobación de identidad/claims comerciales y decisión sobre rutas ambiguas. REVIEW significa documentar y no modificar, no una autorización implícita para la siguiente ronda.

## Ronda 3 - fundamento tecnico aplicado (2026-10-29)

La auditoria anterior se conserva como registro historico. Estado vigente y lista exacta de cambios: [ROUND_3_TECHNICAL_FOUNDATION.md](ROUND_3_TECHNICAL_FOUNDATION.md). Dominio compartido por metadataBase, robots, sitemap y helper de metadata. Inicio y catalogo usan Metadata API con canonical propio absoluto y titulo absoluto para evitar duplicar la marca. Catalogo conserva sus cuatro bloques JSON-LD REVIEW y retira solo las etiquetas metadata migradas de head.tsx.

A03 parcialmente resuelto: sitemap incluye SAS y excluye AsesoriaLegal; conserva las diez URLs REVIEW preexistentes sin decidir su indexabilidad. A04 resuelto en fuente: sin lastModified generado artificialmente. A10: OAI-SearchBot explicito, sin bloquear rastreo. A01/A02/A05/A06/A07/A08/A09/A11 siguen pendientes total o parcialmente: no se declara saneamiento global de canonicals/schema ni HTML desplegado verificado. No se aplico noindex H08 ni se alteraron datos REVIEW.


## Estado R4 (2026-10-29)

R4 consolida parcialmente A02/A08: retira title/meta/link paralelos de `(public)/head.tsx`, comparte IDs Organization/WebSite y publisher en el schema servidor existente, normaliza URL de entidad y breadcrumbs del hub. Metadata API de las dos paginas ya implementada en R3 se conserva sin cambios. No se declara A02/A08 resuelto globalmente: next/head cliente, datos REVIEW y SearchAction permanecen. Cierre y evidencia: [ROUND_4_HOME_SERVICIOS.md](ROUND_4_HOME_SERVICIOS.md).


## Estado R5 (2026-10-29)

R5 aplica metadata prudente y grafo Service/BreadcrumbList servidor solo en /Servicios/Impugnacion. A02/A08 siguen parcialmente abiertos: next/head cliente y LegalService/FAQ REVIEW intactos. Cierre, archivos y pruebas en [ROUND_5_IMPUGNACION.md](ROUND_5_IMPUGNACION.md).


## Estado R6 (2026-10-29)

R6 agrega Metadata API y Service/BreadcrumbList servidor para /Servicios/PermisoSalida. A02/A08 siguen parcialmente abiertos: next/head, LegalService, Offer, FAQ y breadcrumb cliente REVIEW se conservan. No se declara saneamiento global. Cierre: [ROUND_6_PERMISO_SALIDA.md](ROUND_6_PERMISO_SALIDA.md).


## Estado R7 (2026-10-29)

R7 agrega Metadata API y Service/BreadcrumbList servidor en /Servicios/Marcas. A02/A08 siguen parcialmente abiertos: next/head, LegalService/Offer/FAQ y breadcrumb cliente REVIEW intactos. No se declara saneamiento global. Evidencia y archivos: [ROUND_7_MARCAS.md](ROUND_7_MARCAS.md).


## Estado R8 (2026-10-29)

R8 agrega Metadata API y Service/BreadcrumbList servidor solo en /Servicios/ConstitucionSAS. A02/A08 siguen parcialmente abiertos: next/head y LegalService/AggregateOffer/FAQ/breadcrumb cliente REVIEW intactos. No se declara saneamiento global. Cierre: [ROUND_8_SAS.md](ROUND_8_SAS.md).


## Estado R9 (2026-10-29)

R9 implementa noindex/follow en 38 paginas PRIVATE/UTILITY mediante 22 layouts servidor que solo devuelven children. privateUtilityMetadata declara robots generico y googleBot con index:false/follow:true y alternates.canonical:null para retirar el canonical heredado sin apuntar a otra landing. Las seis rutas propietarias conservan su metadata. Sitemap (18 URLs) y robots.ts permanecen intactos; ninguna ruta aplicada esta en sitemap y no se bloquea su rastreo. A01 parcialmente remediado para estas pantallas; canonical global y rutas REVIEW intactos. /deleteCuenta permanece REVIEW por instrucciones publicas. Cierre, evidencia y riesgos en [ROUND_9_INDEXABILIDAD.md](ROUND_9_INDEXABILIDAD.md).


## Estado R10 (2026-10-29) ? vigente

R10 retira ambos SearchAction de servidor (A05 corregido en fuente inspeccionada), completa IDs/publisher ausentes del layout raiz y centraliza Service/BreadcrumbList de las cuatro landings con salida identica. A08 sigue parcial: entidades y schema REVIEW antiguos intactos, sin tocar BODY. No se declara grafo global limpio ni HTML desplegado validado.

Cierre, archivos exactos, evidencia y riesgos: [ROUND_10_STRUCTURED_DATA.md](ROUND_10_STRUCTURED_DATA.md). Los estados anteriores se conservan como registro historico.

## Estado R11 (2026-10-29) - vigente

Search + AI auditado en fuente y contrastado con documentacion oficial. No se cambia codigo: Googlebot/Bingbot reciben allow / de *, OAI-SearchBot ya tiene allow / explicito. GPTBot es independiente de Search; ChatGPT-User no controla inclusion en Search. Sin meta-tags/schema AI ni llms.txt. Se conserva sitemap y noindex R9; REVIEW intacto. IndexNow pendiente de clave real, publicacion y envio posterior autorizado; sin integracion placeholder ni acciones externas. Evidencia aislada y preservacion SHA-256 PASS; sin build ni validacion desplegada. Cierre y archivos exactos: [ROUND_11_SEARCH_AI.md](ROUND_11_SEARCH_AI.md).

## Estado R12 (2026-10-29) - vigente

R12 audita consistencia global en fuente. Las seis rutas propietarias conservan titulo/descripcion por intencion, canonical absoluto y OG/Twitter coherentes. Se corrige A11 parcialmente: logo PNG local 373 x 383, imagen explicita en helper y raiz, Twitter summary. A01/A02/A08 siguen parciales por rutas REVIEW, next/head y entidades antiguas. Robots y 18 URLs del sitemap intactos. No se declara saneamiento global ni HTML desplegado validado.

Cierre, archivos exactos y limites: [ROUND_12_GLOBAL_CONSISTENCY.md](ROUND_12_GLOBAL_CONSISTENCY.md).


## Estado R13 (2026-10-29) - vigente

R13 adversarial: PASS local de 63 paginas, seis propietarias index/follow con canonical propio, 38 PRIVATE/UTILITY noindex y 18 URLs unicas de sitemap sin noindex ni AsesoriaLegal. Sin cambios de codigo: los conflictos restantes estan restringidos por REVIEW o BODY/componentes. Se corrigen filas documentales obsoletas. Persisten 18 rutas con canonical raiz heredado (incluida una redireccion), diez pertenencias REVIEW de sitemap y schema/fuentes metadata concurrentes. No se declara saneamiento global.

Cierre, archivos exactos y evidencia: [ROUND_13_ADVERSARIAL_AUDIT.md](ROUND_13_ADVERSARIAL_AUDIT.md). Los estados anteriores son historicos.
