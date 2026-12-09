# STRUCTURED DATA MATRIX — grafo propuesto

Fecha: 2026-10-29. Ronda 2, solo documentación. No se añadió, retiró o modificó JSON-LD. Propuesta no equivale a observado ni implementado. Evidencia: F03/F11/F16 de FACTS_VERIFIED, A05-A09 de SEO_MASTER_AUDIT y HUMAN_REVIEW_REQUIRED.

## Matriz por ruta

| Ruta | Observado en auditoría/fuente | Propuesta mínima futura | Condición |
| --- | --- | --- | --- |
| `/` | Organization/WebSite y bloques repetidos; dos SearchAction discordantes (F11/A05-A08). | Organization + WebSite con IDs comunes; sin breadcrumb de un solo nivel. | Sin datos pendientes H01/H02. No crear SearchAction; los existentes quedan intactos ahora. |
| `/Servicios` | Organization repetida y BreadcrumbList (A08). | Entidades comunes + BreadcrumbList Inicio → Servicios. | Catálogo sin Service genérico duplicado ni oferta futura. ItemList no necesario. |
| `/Servicios/Impugnacion` | Service/LegalService distribuido; breadcrumb no detectado (A08). | Service + BreadcrumbList Inicio → Servicios → Impugnación de multas. | H05; sin promesa de anulación ni afiliaciones. |
| `/Servicios/PermisoSalida` | LegalService, Offer, FAQPage, BreadcrumbList (`page.tsx:374-487`). | Service + BreadcrumbList Inicio → Servicios → Permiso de salida de menores. | H04/H05; sin reutilizar Offer o afirmar emisión/aceptación. |
| `/Servicios/Marcas` | LegalService, Offer, FAQPage, BreadcrumbList (`page.tsx:116-230`). | Service + BreadcrumbList Inicio → Servicios → Registro de marcas. | H04/H05; sin disponibilidad o concesión garantizada. |
| `/Servicios/ConstitucionSAS` | LegalService, AggregateOffer condicional, FAQPage, BreadcrumbList (`page.tsx:337-423`). | Service + BreadcrumbList Inicio → Servicios → Constitución de SAS. | H04/H05; no consultar minPrice/backend ni trasladar oferta. |
| `/guia-legal-ecuador` | Article, ItemList, FAQPage, BreadcrumbList (`src/app/guia-legal-ecuador/page.tsx:186-269`). | Entidades comunes + BreadcrumbList Inicio → Guía legal Ecuador. | Article/FAQPage/ItemList existentes siguen REVIEW H05: cotejar contenido, autoría, fechas y alcance antes de conservar/ampliar en otra ronda. |
| `/contacto` | Sin bloque local específico reportado; herencia raíz posible. | Entidades comunes; sin nuevo ContactPoint, PostalAddress o LocalBusiness. | H02; no acredita sede/contactos. Schema específico no necesario. |
| `/Servicios/AsesoriaLegal` | Redirección a Servicios F08. | Sin entidad o breadcrumb de landing independiente. | No cambiar redirección/ruta. |
| Todas las rutas REVIEW del inventario | Alcance/uso sin aprobar. | Ningún schema nuevo local. | H03/H07; sitemap no acredita aprobación. |
| Todas las rutas NOINDEX propuestas del inventario | Herencia raíz; pantallas operativas/auxiliares. | Sin entidades de captación ni Service por pantalla. | H08; no usar datos de usuario, diagnósticos, auth, tokens o pagos. |

Fuentes de servicios bajo `src/app/Servicios/<servicio>/page.tsx`. La cobertura restante remite a cada estado de las 63 páginas de [ROUTE_INDEXABILITY_MATRIX.md](ROUTE_INDEXABILITY_MATRIX.md); no crea URLs.

## IDs y propiedades mínimas

IDs técnicos propuestos, no ya implementados ni acreditación empresarial. Usar `@context: https://schema.org`, con `@graph` si facilita consolidación. Las referencias deben resolver a definiciones coherentes en el grafo emitido. Repetir una definición idéntica entre documentos HTML no permite redefinirla con datos contradictorios.

| Nodo | @id propuesto | Propiedades mínimas propuestas |
| --- | --- | --- |
| Organization | `https://nopaylegal.com/#organization` | `@type: Organization`; name NoPay; url `https://nopaylegal.com`. Logo solo tras F15/H06. Sin legalName/founder/sameAs/parentOrganization/dirección/contactos pendientes. |
| WebSite | `https://nopaylegal.com/#website` | `@type: WebSite`; name NoPay; url `https://nopaylegal.com/`; inLanguage es-EC; publisher referencia `https://nopaylegal.com/#organization`. Sin potentialAction/SearchAction. |
| Service multas | `https://nopaylegal.com/Servicios/Impugnacion#service` | name y serviceType: Impugnación de multas de tránsito; url canonical de landing. |
| Service permiso | `https://nopaylegal.com/Servicios/PermisoSalida#service` | name y serviceType: Permiso de salida del país para menores de edad; url canonical de landing. No afirma emitir permiso. |
| Service marcas | `https://nopaylegal.com/Servicios/Marcas#service` | name y serviceType: Registro de marcas; url canonical de landing. |
| Service SAS | `https://nopaylegal.com/Servicios/ConstitucionSAS#service` | name y serviceType: Constitución de SAS; url canonical de landing. |
| BreadcrumbList | Canonical de página + `#breadcrumb` | itemListElement de ListItem; position consecutiva desde 1; name y URL absoluta de cada nivel real. |

Cada Service usa `@type: Service`, `provider: { @id: https://nopaylegal.com/#organization }` y `areaServed: { @type: Country, name: Ecuador }` para contexto observado/autorizado, sin cobertura universal implícita ni países extra. Descripción opcional: usar propuesta prudente de METADATA_MATRIX y cotejar contenido. No copiar claims del schema antiguo automáticamente.

## URLs de breadcrumbs

Inicio siempre corresponde a `https://nopaylegal.com/`; Servicios a `https://nopaylegal.com/Servicios`. En cada servicio, el tercer nivel de la secuencia de la matriz corresponde a su canonical absoluto: dominio `https://nopaylegal.com` + ruta exacta de la fila, conservando mayúsculas. Guía legal Ecuador corresponde a `https://nopaylegal.com/guia-legal-ecuador` y es segundo nivel, sin Servicios como padre. No proponer breadcrumb para inicio/contacto sin necesidad acreditada.

La jerarquía de servicios está respaldada por catálogo y rutas; la guía es recurso separado. Validar representación fiel antes de implementar sin añadir navegación visible. No usar dashboards, formularios o rutas antiguas como niveles para forzar keywords.

## Exclusiones y validación posterior

No proponer Offer, AggregateOffer, AggregateRating, Review, SearchAction ni placeholders. Offer/AggregateOffer existentes quedan H04, sin editar. SearchAction actual se documenta en A05; no se retira ahora. FAQPage/Article/ItemList actuales siguen H05; no ampliar automáticamente ni inventar respuestas, autores, credenciales, fechas, precios o resultados. REVIEW significa no modificar.

En una ronda posterior comprobar JSON válido, IDs estables, provider coherente, URL = canonical, posiciones consecutivas y correspondencia visible/aprobaciones. Inspeccionar HTML inicial para evitar grafos contradictorios y validar con herramientas apropiadas. Sintaxis válida no prueba verdad comercial ni asegura resultados enriquecidos. No se ejecutaron validadores externos ni acciones en Search Console/Bing/GBP/IndexNow.

## Evidencia y cierre

Archivo creado: `docs/seo/STRUCTURED_DATA_MATRIX.md`. Razón: especificar grafo mínimo y exclusiones antes de tocar JSON-LD. Evidencia: F03/F11/F16, A05-A09 y fuentes citadas. REVIEW: H01-H05 identidad/oferta/contenido; H06 HTML/HTTP; H03/H07/H08 conservan política de rutas. Riesgos restantes: schema actual no remediado, datos sin acreditar, duplicaciones y renderizado no comprobado. Solo Markdown; no build funcional necesario.


## Estado R4 (2026-10-29)

Implementacion parcial de IDs comunes en schema servidor existente; Organization/WebSite/publisher/provider usan config compartida. BreadcrumbList existente del hub recibe ID y URLs canonicas sin www; posiciones y nombres iguales. No se agregan bloques ni se implementan Service de las cuatro landings. FAQ, contactos, sameAs, SearchAction y esquema cliente REVIEW conservados. Persisten grafos heredados, logos con www y SearchAction no acreditados: no se declara cumplimiento global ni elegibilidad enriquecida.


## Estado R5 (2026-10-29)

Impugnacion implementa Service https://nopaylegal.com/Servicios/Impugnacion#service y BreadcrumbList #breadcrumb en layout servidor, script application/ld+json. Provider referencia #organization raiz; areaServed Country Ecuador; Inicio /, Servicios /Servicios, Impugnacion /Servicios/Impugnacion con posiciones 1-3. Sin Offer/Review/rating/SearchAction/FAQ nuevos. LegalService y FAQ cliente existentes permanecen REVIEW y pueden duplicar semantica; requiere HTML inicial/hidratado H06 y decision humana H05. No se declara grafo global corregido.


## Estado R6 (2026-10-29)

PermisoSalida implementa Service https://nopaylegal.com/Servicios/PermisoSalida#service y BreadcrumbList #breadcrumb en script servidor application/ld+json. Provider #organization, areaServed Country Ecuador; Inicio /, Servicios /Servicios, Permiso de salida de menores /Servicios/PermisoSalida; posiciones 1-3. No Offer/Review/rating/SearchAction/FAQ nuevos. LegalService con Offer, FAQ y breadcrumb antiguos quedan intactos H04/H05: duplicacion y consistencia final pendientes H06. Layout y schema tambien se heredan en subrutas H08; no son entidades nuevas por pantalla.


## Estado R7 (2026-10-29)

Marcas implementa Service https://nopaylegal.com/Servicios/Marcas#service y BreadcrumbList #breadcrumb en script servidor application/ld+json. Provider #organization, Country Ecuador; Inicio /, Servicios /Servicios, Registro de marcas /Servicios/Marcas; posiciones 1-3. Sin Offer/Review/rating/SearchAction/FAQ nuevos. LegalService/Offer/FAQ/breadcrumb cliente intactos H04/H05: duplicacion y consistencia final pendientes H06. Layout/schema se heredan en dos subrutas H08.


## Estado R8 (2026-10-29)

SAS implementa Service https://nopaylegal.com/Servicios/ConstitucionSAS#service y BreadcrumbList #breadcrumb en script servidor application/ld+json. Provider #organization; Country Ecuador; Inicio /, Servicios /Servicios, Constitucion de SAS /Servicios/ConstitucionSAS; posiciones 1-3. Sin Offer/AggregateOffer/precios/Review/rating/SearchAction/FAQ nuevos. LegalService/AggregateOffer condicional a minPrice, FAQ y breadcrumb cliente intactos H04/H05. No se afirma grafo global corregido ni unicidad; requiere HTML inicial/hidratado H06.


## Estado R9 (2026-10-29)

No cambia ningun JSON-LD. Las 38 paginas PRIVATE/UTILITY de la matriz reciben noindex mediante metadata. Los seis descendientes de Marcas/Permiso conservan el Service/BreadcrumbList heredado de la landing; noindex no elimina ese grafo. Su alcance y HTML final siguen pendientes H06; no se crean entidades de captacion por pantalla.


## Estado R10 (2026-10-29) ? vigente

Estado vigente: Organization #organization y WebSite #website definidos en layout raiz; WebSite publisher #organization y URL raiz con barra, sin SearchAction. Los cuatro Service #service y BreadcrumbList #breadcrumb se generan desde src/lib/seo/structured-data.ts con salida identica a R5-R8. Catalogo mantiene breadcrumb Inicio/Servicios y su Service/FAQ REVIEW. Organization/contactos/FAQ de heads y schema cliente REVIEW siguen intactos; duplicaciones no resueltas. Ningun SearchAction, AggregateRating o tipo Review encontrado en src tras R10. Offer/AggregateOffer antiguos preservados H04. Los seis descendientes noindex de Marcas/Permiso siguen heredando grafo de landing; pendiente H06, sin tocar BODY.

Cierre, archivos exactos, evidencia y riesgos: [ROUND_10_STRUCTURED_DATA.md](ROUND_10_STRUCTURED_DATA.md). Los estados anteriores se conservan como registro historico.


## Estado R12 (2026-10-29) - vigente

Ningun JSON-LD modificado. Se valida aisladamente que los cuatro Service referencian #organization y que sus URL y ultimo breadcrumb coinciden con canonical propietario. IDs, nombres y schema heredado siguen R10. No hay nuevos Offer/Review/rating/SearchAction. Persisten duplicaciones y grafo heredado en seis subrutas noindex, pendientes H06.

Cierre, archivos exactos y limites: [ROUND_12_GLOBAL_CONSISTENCY.md](ROUND_12_GLOBAL_CONSISTENCY.md).


## Estado R13 (2026-10-29) - vigente

R13 comprueba cuatro Service/BreadcrumbList con provider #organization, URL canonica propia y posiciones 1-3. Ningun JSON-LD modificado. Persisten Organization/LegalService/FAQ y ofertas heredadas REVIEW; seis subrutas noindex heredan grafo de Marcas/Permiso. Busqueda en src sin SearchAction/AggregateRating ni tipo Review detectados; no prueba produccion ni veracidad del schema existente.

Cierre, archivos exactos y evidencia: [ROUND_13_ADVERSARIAL_AUDIT.md](ROUND_13_ADVERSARIAL_AUDIT.md). Los estados anteriores son historicos.
