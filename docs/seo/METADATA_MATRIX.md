# METADATA MATRIX — propuestas por intención

Fecha: 2026-10-29. Ronda 2, solo documentación; valores no implementados ni HTML validado. Dominio autorizado F01: `https://nopaylegal.com`. Conservar rutas y mayúsculas. La política completa de las 63 páginas permanece en [ROUTE_INDEXABILITY_MATRIX.md](ROUTE_INDEXABILITY_MATRIX.md).

## Landings candidatas a INDEX

Canonical absoluto = dominio autorizado + ruta exacta de cada fila, incluida `/` para inicio. Propuesta robots para las ocho filas: `index: true, follow: true`, condicionada a HTTP/HTML válido. INDEX no prueba indexación ni levanta REVIEW de datos.

| Ruta | Title final propuesto | Meta description propuesta | Evidencia / condición |
| --- | --- | --- | --- |
| `/` | NoPay LegalTech Ecuador | NoPay es una plataforma LegalTech en Ecuador con servicios legales digitales de impugnación de multas, permisos de salida de menores, marcas y SAS. | F03; `src/app/(public)/page.tsx:7-10`; catálogo. Sin tiempos o acreditaciones. |
| `/Servicios` | Servicios legales digitales en Ecuador · NoPay | Conoce los servicios legales digitales de NoPay en Ecuador: impugnación de multas, permiso de salida de menores, registro de marcas y constitución de SAS. | `src/app/Servicios/ServiciosPageClient.tsx:54-100`; no presentar servicios futuros como disponibles. |
| `/Servicios/Impugnacion` | Impugnar multas en Ecuador · NoPay | Conoce el servicio de NoPay para la impugnación de multas de tránsito en Ecuador y la información disponible para iniciar tu solicitud. | F03/F05; layout local; sin promesas o lista de agencias sin validar. H05. |
| `/Servicios/PermisoSalida` | Permiso de salida de menores en Ecuador · NoPay | Conoce el servicio de NoPay relacionado con el permiso de salida del país para menores de edad en Ecuador y la información para iniciar tu solicitud. | `PermisoSalida/page.tsx:374-392`; sin prometer emisión o aceptación. H05. |
| `/Servicios/Marcas` | Registro de marcas en Ecuador · NoPay | Conoce el servicio de NoPay para el registro de marcas en Ecuador y la información disponible para iniciar tu solicitud. | `Marcas/page.tsx:116-135`; no garantiza concesión. H05. |
| `/Servicios/ConstitucionSAS` | Constituir una SAS en Ecuador · NoPay | Conoce el servicio de NoPay para la constitución de SAS en Ecuador y la información disponible para iniciar tu solicitud. | `ConstitucionSAS/page.tsx:337-351`; sin tarifas/plazos; ruta antigua sigue H03. |
| `/guia-legal-ecuador` | Guía legal de Ecuador · NoPay LegalTech | Consulta la guía de NoPay sobre trámites legales en Ecuador: multas de tránsito, permisos de salida de menores, marcas y constitución de SAS. | `src/app/guia-legal-ecuador/page.tsx:71-100`; informativa; H05 sigue abierto sobre contenido. |
| `/contacto` | Contacto · NoPay LegalTech Ecuador | Consulta los canales de contacto publicados por NoPay para información sobre sus servicios legales digitales en Ecuador. | F12; no reproduce teléfono, horario, dirección ni perfiles H02. |

Fuentes de servicios abreviadas bajo `src/app/Servicios/`. Las descripciones resumen temas observados; no certifican prestación ni cumplimiento jurídico. Si aplicarlas exigiera corregir texto visible, documentar REVIEW sin cambiarlo.

## OG/Twitter y reglas de resolución

| Campo | Propuesta | Condición |
| --- | --- | --- |
| metadataBase | `new URL('https://nopaylegal.com')` | Host desplegado pendiente H06. |
| alternates.canonical | URL absoluta propia de la fila | No heredar inicio en otras landings. |
| title | Exactamente el título final de la fila | Revisar template heredado para no duplicar marca. |
| openGraph.title / twitter.title | Mismo título final de la fila | Sin claims adicionales heredados. |
| openGraph.description / twitter.description | Misma descripción de la fila | Una intención por página. |
| openGraph.url | Mismo canonical absoluto | Sin www, parámetros de sesión o tokens. |
| openGraph.siteName | `NoPay` | Marca, no razón social acreditada. |
| openGraph.locale / type | `es_EC` / `website` | No convertir guía en Article por etiqueta social. |
| Idioma | Conservar HTML `es-EC` (F04) | Sin hreflang de traducciones inexistentes. |
| Imagen OG/Twitter | Candidato existente `https://nopaylegal.com/images/logo.png` | F15/A11/H06: validar representación, dimensiones y HTTP antes de fijar width/height/card. No usar home-og.jpg ausente ni crear/editar imágenes. |
| Alt candidato | `NoPay LegalTech Ecuador` | Solo si corresponde al logo validado. |
| Twitter card | Pendiente de validar activo/proporción | No fijar summary_large_image sin comprobar imagen; sin @usuario inventado. |
| Otros campos | Sin nuevos authors, founder, contacto, sameAs o claims de IA/experiencia | H01/H02/H05. Sin meta keywords nuevos ni tags IA especiales. |

Preferir Metadata API en servidor y layouts exclusivamente de metadata para páginas cliente, devolviendo `children` sin wrappers. Consolidar las fuentes concurrentes de API/head.tsx/next/head solo en una ronda autorizada de implementación. En esta ronda permanecen intactas (F05-F06).

## Resto del inventario

| Conjunto según matriz de 63 páginas | Tratamiento propuesto | Restricción |
| --- | --- | --- |
| `/Servicios/AsesoriaLegal` | Sin metadata de landing independiente; destino observado `/Servicios`; excluir del sitemap propuesto. | F08; no modificar redirect. |
| Todas las filas NOINDEX propuestas | `index: false, follow: true`; fuera del sitemap; sin metadata de captación. No canonicalizar a inicio/otra landing para sustituir noindex. Resolver canonical existente antes de implementar. | H08; no bloquear rastreo antes de poder leer noindex; sin tocar auth/flujos. |
| Todas las filas REVIEW | Sin asignar nuevos title, description, canonical, robots o sitemap. | H03/H07; estar en sitemap no acredita aprobación. |

La cobertura por estado remite a cada ruta exacta del inventario sin reemplazar decisiones. No generar URLs concretas de tokens/usuarios.

## Evidencia, validación y cierre

Archivo creado: `docs/seo/METADATA_MATRIX.md`. Razón: especificar valores por intención y reglas comunes. Evidencia: F01/F03-F06/F08/F12/F15 de [FACTS_VERIFIED.md](FACTS_VERIFIED.md) y fuentes citadas. REVIEW: H01-H08 conservan sus límites, incluido H04 para ofertas/precios.

Pendiente H06: comprobar un title, description y canonical efectivos por HTML inicial; OG/Twitter coherentes; ausencia de herencia raíz/duplicados; HTTP, X-Robots-Tag, robots y sitemap. OAI-SearchBot depende de acceso/indexabilidad normales, sin etiquetas IA; F10 no acredita acceso efectivo en producción. Riesgo restante: fuentes concurrentes, imagen sin validar y HTML/HTTP no comprobado. No build por cambios exclusivamente Markdown; no acciones externas.

## Estado de implementacion R3 (2026-10-29)

Solo las filas `/` y `/Servicios` implementadas mediante `publicPageMetadata`: titulo final absoluto, descripcion, canonical absoluto, OG title/description/url y Twitter title/description. Twitter usa summary; no se agregan imagenes ni dimensiones no verificadas. El helper no agrega claims, contactos, keywords, entidades ni tags de IA. metadataBase raiz consume el dominio compartido. Catalogo conserva exactamente su funcion que devuelve ServiciosPageClient.

Las otras seis filas siguen propuestas. No se extienden layouts de servicios: sus descendientes incluyen pantallas H08 y no deben heredar una nueva politica SEO sin resolver alcance. El canonical raiz existente y fuentes next/head/head.tsx de inicio siguen como riesgos documentados, no se presume una sola etiqueta efectiva. Schema y campos REVIEW intactos. Validacion local y archivos exactos en ROUND_3_TECHNICAL_FOUNDATION.md.


## Estado R4 (2026-10-29)

Las dos filas `/` y `/Servicios` siguen implementadas con los valores R3, sin cambios a page.tsx. Se retira metadata duplicada de `(public)/head.tsx`. La consolidacion sigue parcial: `HomePageClient.tsx` contiene next/head con titulos/descripciones distintos y claims H01/H05; por reglas de componentes y REVIEW no se modifica. No se afirma una unica etiqueta efectiva hasta validar HTML inicial/hidratado H06. Las seis filas restantes siguen propuestas.


## Estado R5 (2026-10-29)

La fila /Servicios/Impugnacion queda implementada en layout servidor mediante publicPageMetadata; title absoluto y descripcion exactos de matriz, canonical absoluto propio, OG/Twitter consistentes, twitter summary y robots index/follow. Se retiran de ese layout keywords locales, listas de autoridades, claims IA/experiencia y dimensiones sociales no verificadas; no se modifican datos REVIEW de la pagina. Metadata global heredable (p. ej. keywords) y next/head cliente siguen pendientes. Las otras cinco filas distintas de inicio/catalogo/Impugnacion siguen propuestas.


## Estado R6 (2026-10-29)

Fila /Servicios/PermisoSalida implementada mediante layout servidor: titulo absoluto y descripcion exactos de matriz; canonical propio absoluto, OG/Twitter coherentes, summary, index/follow. No nuevas keywords, imagenes o tags IA. Inicio/catalogo/Impugnacion conservados. Marcas/SAS/guia/contacto siguen propuestas en esta secuencia. next/head cliente conserva metadata distinta; unicidad efectiva pendiente H06. Metadata del layout puede heredarse por las cuatro pantallas descendientes H08; no se cambia su politica ni se afirma aislamiento de landing.


## Estado R7 (2026-10-29)

Fila /Servicios/Marcas implementada mediante layout servidor: titulo absoluto y descripcion exactos de matriz; canonical propio absoluto, OG/Twitter coherentes, summary, index/follow. No nuevas keywords, imagenes ni tags IA. SAS/guia/contacto siguen propuestas en esta secuencia. next/head cliente conserva metadata distinta: unicidad efectiva pendiente H06. Layout se hereda en RegistroMarca y MarcasDashboard H08; no se afirma aislamiento de landing.


## Estado R8 (2026-10-29)

Fila /Servicios/ConstitucionSAS implementada en layout servidor: titulo absoluto y descripcion exactos de matriz; canonical propio absoluto, OG/Twitter coherentes, summary, index/follow. Sin nuevas keywords, imagenes o tags IA. Guia/contacto siguen propuestas. next/head cliente conserva metadata distinta: unicidad efectiva pendiente H06. No hay paginas descendientes locales de SAS.


## Estado R9 (2026-10-29)

R9 implementa noindex/follow en 38 paginas PRIVATE/UTILITY mediante 22 layouts servidor que solo devuelven children. privateUtilityMetadata declara robots generico y googleBot con index:false/follow:true y alternates.canonical:null para retirar el canonical heredado sin apuntar a otra landing. Las seis rutas propietarias conservan su metadata. Sitemap (18 URLs) y robots.ts permanecen intactos; ninguna ruta aplicada esta en sitemap y no se bloquea su rastreo. No se agregan titulos, descripciones, keywords, imagenes, tags IA ni canonicals con tokens. /deleteCuenta queda REVIEW; la matriz de rutas contiene el detalle vigente. H06 sigue abierto.


## Estado R12 (2026-10-29) - vigente

Las seis rutas propietarias mantienen los valores de titulo/descripcion implementados R3-R8. publicPageMetadata ahora declara explicitamente el logo absoluto en OG y Twitter: 373 x 383 segun cabecera PNG local, alt NoPay LegalTech Ecuador, card summary. Raiz reutiliza la misma declaracion y corrige 1200 x 630. No cambia el activo. Guia conserva metadata propia divergente y herencia Twitter; contacto conserva metadata raiz: no se implementan sus propuestas porque siguen condiciones REVIEW H02/H05/H06. No se modifica metadata de rutas REVIEW. Los registros previos son historicos.

Cierre, archivos exactos y limites: [ROUND_12_GLOBAL_CONSISTENCY.md](ROUND_12_GLOBAL_CONSISTENCY.md).


## Estado R13 (2026-10-29) - vigente

R13 confirma seis propietarias con canonical propio absoluto, index/follow, OG.url igual a canonical y titulos coherentes con Twitter. Las 38 PRIVATE/UTILITY conservan noindex generico/Googlebot y canonical null. 18 rutas heredan canonical raiz en fuente, incluida AsesoriaLegal que redirige; no se cambia ninguna por restricciones REVIEW. Cinco imports next/head siguen presentes; no se afirma duplicacion efectiva sin HTML inicial/hidratado H06.

Cierre, archivos exactos y evidencia: [ROUND_13_ADVERSARIAL_AUDIT.md](ROUND_13_ADVERSARIAL_AUDIT.md). Los estados anteriores son historicos.
