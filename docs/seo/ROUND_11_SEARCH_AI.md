# ROUND 11 — Search + AI

Fecha: 2026-10-29. Auditoria tecnica de la copia shadow y contraste con fuentes oficiales. R1-R10 se conservan. Resultado: configuracion de rastreo suficiente en fuente; no se necesita cambiar codigo. No se uso Git, entorno, credenciales, dependencias nuevas, backend ni flujos.

## Evidencia local y decision

| Capa | Observado | Decision y limite |
| --- | --- | --- |
| Google Search | robots.ts permite `/` mediante `*`; metadata raiz permite index/follow y snippets sin limite para Googlebot. Las seis rutas propietarias tienen metadata especifica. | Conservar. Permiso de rastreo y metadata no prueban indexacion ni HTML final. Google-Extended no sustituye Googlebot para Search. |
| Bing | Bingbot recibe `*`, allow `/`; no hay grupo especifico que anule ese permiso. | Conservar; no hace falta un grupo Bingbot identico. El noindex generico de PRIVATE/UTILITY debe ser legible en HTML efectivo. |
| ChatGPT Search | Grupo OAI-SearchBot explicito, allow `/`. | Conservar: es el control de rastreo para Search. Revisar acceso real CDN/WAF posteriormente H06. |
| Entrenamiento OpenAI | GPTBot tiene grupo independiente, allow `/`. | Conservar politica existente. Permitir GPTBot no es requisito para aparecer en ChatGPT Search; esta ronda no decide una nueva politica de entrenamiento. |
| Acciones de usuario | ChatGPT-User tiene allow `/`. | Conservar; no controla inclusion en Search. OpenAI indica que robots puede no aplicar a peticiones iniciadas por usuarios. |
| Otros agentes | Google-Extended y PerplexityBot mantienen allow `/`. | No ampliar ni reinterpretar estos permisos como garantia de presencia en buscadores. |
| Sitemap | 18 URLs unicas, dominio sin www, seis propietarios incluidos, sin lastModified inventado. | Conservar las diez pertenencias REVIEW; no confundir sitemap con aprobacion editorial o indexacion. |
| PRIVATE/UTILITY | Politica R9: 38 paginas, noindex/follow generico y Googlebot, canonical null, fuera del sitemap. robots permite rastreo. | Conservar para permitir lectura de noindex. No es un control de seguridad. No visitar cuentas ni URLs con tokens reales. |
| Verificacion | Existe archivo publico Google de verificacion. | Su presencia no acredita propiedad verificada en Search Console. No se agrega token Bing, Google u otro inventado. |

No se agregan meta-tags AI, schema AI, llms.txt ni archivos alternativos de descubrimiento. El grafo Organization/WebSite/Service/BreadcrumbList de R10 y sus campos REVIEW permanecen intactos. No hay promesa de ranking, citacion o resultados enriquecidos.

## Fuentes oficiales consultadas

- [OpenAI Crawlers](https://developers.openai.com/api/docs/bots): OAI-SearchBot es el rastreador de Search; GPTBot tiene proposito independiente de entrenamiento. ChatGPT-User atiende acciones iniciadas por usuarios. El acceso tambien depende de la infraestructura.
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features): aplican requisitos normales de indexacion y elegibilidad de snippets; no se requieren archivos AI ni schema especial. No se garantiza inclusion.
- [Google: crawlers and fetchers](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers): distinguir rastreadores automaticos de peticiones iniciadas por usuarios y verificar identidad de agentes en infraestructura.
- [Bing: robots.txt](https://www.bing.com/webmasters/help/how-to-create-a-robots-txt-file-cb7c31ec) y [Bing: Block URLs](https://www.bing.com/webmasters/help/?topicid=264e560a): el indice oficial de busqueda describe que un grupo especifico reemplaza al generico y que Bingbot necesita rastrear para leer NOINDEX. La apertura directa devuelve shell JavaScript; no se afirma haber leido el cuerpo completo de esas paginas. La conclusion sobre allow local se comprobo independientemente con el generador.
- [IndexNow: protocolo](https://www.indexnow.org/documentation): requiere prueba de titularidad mediante archivo de clave en el host y envio posterior de URLs. La recepcion no garantiza indexacion.

## IndexNow: pendiente, sin implementar

No se busco, leyo, genero ni publico una clave. No se crea archivo placeholder, endpoint, script, dependencia ni envio automatico. Sin clave real proporcionada por el responsable y sin publicacion posterior en el host, una integracion seria incompleta.

Accion posterior del responsable: disponer de una clave real; publicar su archivo UTF-8 en el host canonico y verificar HTTP 200/contenido correcto; seleccionar solo URLs publicas aprobadas realmente nuevas, modificadas o eliminadas; realizar el envio autorizado; registrar fecha, URLs y respuesta sin copiar la clave al informe. No enviar por defecto las 18 URLs: hay diez pertenencias REVIEW. Excluir rutas privadas, pagos, diagnosticos y tokens. Una respuesta 200 confirma recepcion; 202 deja validacion de clave pendiente. Ninguna significa indexacion.

## Validacion

Evaluacion aislada con TypeScript instalado y VM, sin importar Next runtime, modulos operativos o entorno: PASS (exit 0). Se ejecutaron robots.ts, sitemap.ts y config.ts con imports limitados al helper SEO. Se comprobo allow `/` sin disallow para Googlebot, bingbot, OAI-SearchBot, GPTBot y ChatGPT-User; sitemap canonico, 18 URLs unicas, seis propietarios y ausencia de lastModified; noindex generico/Googlebot y canonical null del helper privado; ausencia de public/llms.txt y src/app/llms.txt.

Preservacion SHA-256: los 223 archivos inventariados en src, public, package.json y next.config.ts permanecen identicos; sin altas/bajas en src/public. Por tanto BODY, componentes, estilos, imagenes, rutas, schema, APIs y comportamiento de aplicacion no cambian. La instantanea tmp/round11-before.json es desechable y no es entregable ni dependencia productiva. No se ejecuto build: solo cambia Markdown; no se carga entorno ni se afirma validacion visual/HTTP desplegada.

## Archivos exactos cambiados y motivo

1. `docs/seo/ROUND_11_SEARCH_AI.md`: informe, fuentes, evidencia, IndexNow y cierre.
2. `docs/seo/SEO_MASTER_AUDIT.md`: estado R11 y enlace al informe.
3. `docs/seo/FACTS_VERIFIED.md`: evidencia R11 y limites de comprobacion.
4. `docs/seo/HUMAN_REVIEW_REQUIRED.md`: pendientes de infraestructura y clave/accion IndexNow.
5. `docs/seo/ROUTE_INDEXABILITY_MATRIX.md`: confirmar que R11 conserva la politica R9.

## REVIEW y riesgo restante

H01-H05/H07/H09-H17 siguen abiertos y sin cambios. H08 conserva la resolucion parcial R9, con /deleteCuenta y demas rutas REVIEW intactas. H06 pendiente: comprobar host/redirects, robots.txt y sitemap.xml desplegados, HTTP y X-Robots-Tag, HTML inicial/hidratado de las seis landings y muestras PRIVATE/UTILITY, lectura efectiva de noindex y canonical; confirmar en logs verificados que Googlebot, Bingbot y OAI-SearchBot atraviesan CDN/WAF sin challenges ni bloqueos. No basta con simular un User-Agent para probar acceso desde IPs oficiales.

Persisten metadata concurrente, canonical raiz heredable en rutas sin override, schema antiguo REVIEW y grafo de landing heredado por seis descendientes noindex. Esta ronda no los modifica ni certifica que esten resueltos. IndexNow queda pendiente de clave real y accion posterior. No se realizaron acciones en Search Console, Bing Webmaster Tools, GBP o IndexNow ni solicitudes a produccion NoPay.
