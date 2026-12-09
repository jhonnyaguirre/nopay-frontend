# FACTS VERIFIED — evidencia local

Fecha: 2026-10-29. “Verificado” se limita al contenido de la copia shadow o a instrucciones del usuario. No acredita realidad jurídica, prestación comercial, propiedad de perfiles ni estado de producción.

| ID | Hecho comprobado | Fuente / alcance |
| --- | --- | --- |
| F01 | Dominio canónico autorizado: `https://nopaylegal.com`. | `tmp/CODEX_SEO_FEEDBACK.md`; coincide con SITE_URL en layout, sitemap y robots. No se probó redirección de www. |
| F02 | Hay 63 archivos page.tsx en src/app. | Inventario `rg --files src/app -g page.tsx`; matriz completa en ROUTE_INDEXABILITY_MATRIX.md. |
| F03 | Existen las seis rutas propietarias indicadas por el usuario. | Sus page.tsx, incluida raíz en `(public)`; intención definida por instrucción, no por métricas de búsqueda. |
| F04 | Layout raíz declara metadataBase, canonical `/`, robots index/follow y html lang es-EC. | `src/app/layout.tsx:12-83,139`. No se verificó HTML resuelto por ruta. |
| F05 | Metadata API local detectada en inicio, guía y layout de Impugnacion. | `(public)/page.tsx:7`; `guia-legal-ecuador/page.tsx:26`; `Servicios/Impugnacion/layout.tsx:6`. |
| F06 | Home e Impugnacion tienen múltiples fuentes SEO; Marcas, Permiso y SAS usan next/head en páginas cliente. | `(public)/HomePageClient.tsx:1-3`; páginas de servicio líneas 1-4 y bloques Head. No se acredita eficacia SSR de esos bloques. |
| F07 | Sitemap contiene 18 entradas; omite ConstitucionSAS e incluye ConstitucionEmpresasPage y AsesoriaLegal. | `src/app/sitemap.ts`; catálogo enlaza SAS en `ServiciosPageClient.tsx:94`. |
| F08 | AsesoriaLegal ejecuta redirect('/Servicios'). | `src/app/Servicios/AsesoriaLegal/page.tsx:1-5`. No se midió código HTTP desplegado. |
| F09 | lastModified usa new Date() compartida por entradas. | `src/app/sitemap.ts:7` y campos lastModified. No equivale a fecha editorial comprobada. |
| F10 | robots fuente permite `/` al comodín; no contiene disallow ni regla OAI-SearchBot explícita. | `src/app/robots.ts`. No se revisaron CDN/WAF/cabeceras ni rastreo real. |
| F11 | Organization y WebSite están declarados en layout; SearchAction en layout y head público con destinos diferentes. | `src/app/layout.tsx:104-135`; `(public)/head.tsx:71-80`. Ningún `/buscar/page.tsx` en inventario. |
| F12 | Footer y contacto publican info@nopaylegal.com, WhatsApp terminado en 7186 y Cuenca, Ecuador. | `resources/Footer.tsx:26,289-299`; `contacto/page.tsx:76-108`. Son datos publicados en fuente; titularidad, vigencia y domicilio legal no acreditados. |
| F13 | Footer enlaza perfiles Facebook/LinkedIn distintos de los declarados en head. | `resources/Footer.tsx:83-89` versus `src/app/head.tsx:18-21`. Ninguno se certifica como oficial. |
| F14 | Home declara legalName, fundador/CEO y relación con Softcorp; footer enlaza otro dominio Softcorp. | `(public)/HomePageClient.tsx:58-108`; `resources/Footer.tsx:272`. Son claims pendientes H01, no hechos empresariales verificados. |
| F15 | logo.png, favIcon.png y favicon.svg existen bajo public/images; no se encontró public/images/seo/home-og.jpg. | Inventario público de nombres. No se verificaron dimensiones, respuesta HTTP ni favicon.ico. |
| F16 | Hay Offer en Marcas y Permiso y AggregateOffer condicional en SAS. | `Servicios/Marcas/page.tsx:138-142`; `Servicios/PermisoSalida/page.tsx:395-399`; `Servicios/ConstitucionSAS/page.tsx:354-362`. No se validaron importes ni disponibilidad. |
| F17 | package.json declara next ^15.3.1, react ^19.1.0 y build next build. | Declaración de dependencias, no versión instalada confirmada. No se instalaron ni modificaron dependencias. |

## No verificado; no reutilizar como hecho

Razón social, RUC, fundador/CEO, propiedad de Softcorp, perfiles oficiales, dirección postal completa, acreditación de abogados, alianzas, certificaciones, disponibilidad, éxito de impugnaciones, tiempos, precios y alcance jurídico. Tampoco indexación real, demanda de palabras clave, ranking, Search Console, Bing, GBP, IndexNow, renderizado final o elegibilidad de resultados enriquecidos.

No se identificó AggregateRating o Review en los bloques SEO inspeccionados; esto no es una garantía sobre producción o archivos no inspeccionados. La aparición de texto con acentos incorrectos en una lectura inicial de consola no se considera prueba de corrupción: se releyeron fuentes con UTF-8 y no se modificaron textos.

## Evidencia local R3 (2026-10-29)

- F18: `src/lib/seo/config.ts` exporta el dominio autorizado y helper tipado para inicio/catalogo; `layout.tsx` reutiliza ese dominio sin editar JSX ni schema.
- F19: Metadata API de inicio y catalogo declara canonical absoluto sin www; titulos/descripciones de la matriz; title.absolute, OG y Twitter consistentes. No prueba HTML efectivo ni elimina fuentes heredadas de inicio.
- F20: sitemap ejecutado aisladamente devuelve 18 URLs unicas con page.tsx existente, incluye SAS, excluye AsesoriaLegal y no emite lastModified. Diez pertenencias REVIEW anteriores conservadas.
- F21: robots ejecutado aisladamente mantiene reglas previas y suma OAI-SearchBot allow /. No hay disallow ni prueba de acceso real.
- F22: TypeScript sin emision y verificaciones aisladas: resultados en ROUND_3_TECHNICAL_FOUNDATION.md. No build, credenciales, flujos, Git ni acciones externas.

F05-F10 describen el estado de auditoria anterior y deben leerse con estas actualizaciones; no se cambia el valor probatorio de los datos empresariales REVIEW.


## Estado R4 (2026-10-29)

F23: `(public)/head.tsx` ya no contiene title/meta/link; conserva FAQ, contactos, perfiles y SearchAction exactamente. F24: config exporta ORGANIZATION_ID y WEBSITE_ID; layout servidor usa ambos y publisher; heads usan Organization ID, hub provider y breadcrumb canonical. F25: comparacion contra instantanea previa confirma Home/Servicios page y sus dos clientes byte a byte iguales, JSX raiz igual; JSON-LD evaluado aisladamente y campos REVIEW comparados. TypeScript PASS. No equivale a HTML final ni realidad empresarial acreditada.


## Estado R5 (2026-10-29)

F26: layout de Impugnacion consume helper compartido con titulo/descripcion de matriz y canonical absoluto. F27: emite Service #service con provider #organization y Country Ecuador, mas BreadcrumbList #breadcrumb de tres niveles. F28: TypeScript sin emision PASS; evaluacion aislada de metadata/JSON-LD/children PASS; page.tsx identico byte a byte frente a instantanea previa. No prueba HTML final ni veracidad de claims existentes. Runner feedback R4 registra build/BODY/allowlist PASS de R4, no de R5.


## Estado R6 (2026-10-29)

F29: nuevo layout PermisoSalida consume publicPageMetadata con valores exactos de matriz y canonical propio. F30: Service #service referencia ORGANIZATION_ID; Country Ecuador y BreadcrumbList #breadcrumb con tres niveles. F31: evaluacion aislada PASS para metadata, JSON-LD y children; SHA-256 confirma landing y cuatro paginas descendientes intactas. TypeScript sin emision PASS. No acredita HTML final ni claims comerciales. Feedback R5 reporta build/BODY/allowlist PASS de R5, no de R6.


## Estado R7 (2026-10-29)

F32: layout Marcas consume publicPageMetadata con titulo/descripcion exactos de matriz, canonical propio y OG/Twitter consistentes. F33: Service #service referencia ORGANIZATION_ID; Country Ecuador y BreadcrumbList #breadcrumb con posiciones 1-3. F34: evaluacion aislada de metadata/JSON-LD/children PASS; SHA-256 confirma landing y dos paginas descendientes intactas; TypeScript sin emision PASS. No prueba HTML final ni claims existentes. Feedback recibido R6 registra build/BODY/allowlist PASS de R6, no de R7.


## Estado R8 (2026-10-29)

F35: layout SAS consume publicPageMetadata con titulo/descripcion de matriz, canonical propio y OG/Twitter coherentes. F36: Service #service referencia ORGANIZATION_ID; Country Ecuador y BreadcrumbList #breadcrumb con posiciones 1-3. F37: evaluacion aislada de metadata/JSON-LD/children PASS; SHA-256 de pagina SAS y SessionPaymentManager intactos; TypeScript sin emision PASS. No prueba HTML final ni realidad comercial. Feedback recibido acredita build/BODY/allowlist R7, no R8.


## Estado R9 (2026-10-29)

F38: 22 nuevos layouts de metadata cubren 38 de las 63 paginas; politica noindex/follow y canonical null evaluada aisladamente. F39: /deleteCuenta publica instrucciones para solicitar eliminacion de datos Facebook; no se acredita pantalla privada, pasa a REVIEW sin edicion. F40: TypeScript sin emision PASS; evaluacion de exports/children, cobertura y ausencia en sitemap PASS. La preservacion SHA-256 y lista exacta constan en ROUND_9_INDEXABILIDAD.md. Feedback recibido corresponde a build/BODY/allowlist R8, no a R9. Sin build R9 ni verificacion HTTP/HTML desplegado.


## Estado R10 (2026-10-29) ? vigente

F41: cuatro layouts consumen serviceStructuredData; evaluacion aislada confirma salida JSX/JSON-LD y metadata identicas. F42: layout raiz recibido no tenia IDs/publisher, a diferencia del registro R4; R10 los implementa y retira SearchAction de raiz y public head. Campos REVIEW preservados. F43: TypeScript sin emision PASS; SHA-256 confirma 177 archivos src existentes intactos y solo seis existentes cambiados, mas un helper nuevo; BODY raiz identico. No build R10 ni HTML desplegado. Feedback recibido corresponde a R9.

Cierre, archivos exactos, evidencia y riesgos: [ROUND_10_STRUCTURED_DATA.md](ROUND_10_STRUCTURED_DATA.md). Los estados anteriores se conservan como registro historico.

## Estado R11 (2026-10-29) - vigente

F44: evaluacion aislada de robots.ts confirma allow / sin disallow para Googlebot y bingbot mediante *, y OAI-SearchBot/GPTBot/ChatGPT-User mediante grupos propios. Permisos no acreditan acceso CDN/WAF ni indexacion. F45: sitemap evaluado conserva 18 URLs unicas canonicas, seis propietarios y ausencia de lastModified; helper privado conserva noindex generico/Googlebot y canonical null. F46: 223 archivos src/public y dos configuraciones inventariados en total permanecen identicos por SHA-256; sin altas/bajas en src/public. R11 solo cambia cinco documentos Markdown. No build, entorno, credenciales ni acciones externas. Fuentes oficiales y limites Bing/produccion en [ROUND_11_SEARCH_AI.md](ROUND_11_SEARCH_AI.md). GPTBot no es requisito de ChatGPT Search; no se agrega llms.txt ni marcado AI. IndexNow no implementado: requiere clave real y accion posterior.

## Estado R12 (2026-10-29) - vigente

F47: cabecera PNG de public/images/logo.png declara 373 x 383; no se modifica imagen ni se acredita respuesta HTTP. F48: helper publica imagen absoluta OG/Twitter y raiz reutiliza la misma definicion; Twitter summary. F49: evaluacion aislada PASS de las seis metadata propietarias, relaciones provider/breadcrumb, 18 URLs unicas y robots/noindex. Comparacion SHA-256 confirma solo dos archivos src modificados; todo public y las paginas intactos; JSX, viewport y esquemas raiz identicos. TypeScript sin emision PASS. No build R12 ni validacion desplegada. Feedback recibido acredita build/BODY/allowlist de R11, no R12.

Cierre, archivos exactos y limites: [ROUND_12_GLOBAL_CONSISTENCY.md](ROUND_12_GLOBAL_CONSISTENCY.md).


## Estado R13 (2026-10-29) - vigente

F50: evaluacion aislada por AST/TypeScript/VM confirma seis propietarias index/follow, 38 noindex generico/Googlebot con canonical null y 18 URLs unicas de sitemap existentes, sin noindex ni AsesoriaLegal. F51: 18 rutas conservan canonical raiz en fuente (17 sin override y una redireccion); diez entradas sitemap siguen REVIEW. F52: SHA-256 confirma src/public y configuraciones inventariadas intactos, sin altas/bajas; solo Markdown cambiado. Sin build R13, HTTP ni HTML. Feedback recibido reporta build/BODY/allowlist PASS R12 exclusivamente.

Cierre, archivos exactos y evidencia: [ROUND_13_ADVERSARIAL_AUDIT.md](ROUND_13_ADVERSARIAL_AUDIT.md). Los estados anteriores son historicos.
