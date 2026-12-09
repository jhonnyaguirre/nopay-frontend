# HUMAN REVIEW REQUIRED — REVIEW = no tocar

Fecha: 2026-10-29. Estado vigente R14: H01-H07/H09-H17 abiertos; H08 resuelto parcialmente solo para las 38 paginas noindex autorizadas en R9. Los registros por ronda siguientes son historicos. No se modificó código, copy, schema existente, precio, rutas ni flujos para resolverlas. Las propuestas del audit no levantan estas restricciones.

| ID / prioridad | Elemento y evidencia | Decisión / prueba humana necesaria | Límite de actuación |
| --- | --- | --- | --- |
| H01 / alta | legalName, fundador/CEO, Person, parentOrganization y sameAs Softcorp en `(public)/HomePageClient.tsx:58-108`; dominio Softcorp distinto en Footer:272. | Responsable legal/marca debe aportar razón social y relación societaria, identidad y cargo autorizados y dominio oficial. Distinguir proveedor tecnológico de matriz e identidad equivalente. | No asumir que NoPay es razón social ni que Softcorp es la misma entidad. No expandir claims ni modificar texto visible. |
| H02 / alta | Teléfono de apariencia placeholder en `(public)/head.tsx:65`; perfiles de head difieren del Footer:83-89; Cuenca en layout:120. | Marca/operaciones debe confirmar teléfono, perfiles oficiales, contacto y si Cuenca es localidad operativa o domicilio acreditado. | No sustituir por dato inferido; no crear PostalAddress completa ni GBP; no publicar sameAs no confirmado. |
| H03 / alta | `/Servicios/ConstitucionEmpresasPage` en sitemap; SAS en catálogo; `/Servicios/landingActivos` opera con sesión. | Producto debe definir función y política SEO de antigua constitución, landingActivos y páginas de otros servicios. | No redirigir, fusionar, renombrar ni cambiar rutas/copy. Propiedad SAS sigue en ConstitucionSAS. |
| H04 / alta | Offer en Marcas:138 y Permiso:395; AggregateOffer SAS:356 ligado a minPrice. | Comercial/legal debe validar alcance, disponibilidad y semántica de ofertas frente a servicio realmente contratado; decidir si se retiran del schema en ronda autorizada. | No consultar/modificar backend, pagos, precios, diagnósticos o lógica para resolver SEO; no inventar importes ni reseñas. |
| H05 / alta | FAQ de head y servicios; guía con Article/FAQ/ItemList; claims de automatización y presentación de apelación en `(public)/head.tsx:100-105`. | Profesional responsable debe confirmar exactitud, límites jurisdiccionales y correspondencia con texto visible. Revisar intención informativa de guía. | No reescribir afirmaciones legales o copy; no añadir garantías, credenciales ni citas inventadas. |
| H06 / media | Configuración local no demuestra HTTP, canonical resuelto, robots efectivo ni accesibilidad a OAI-SearchBot. | Validación de producción autorizada: HTTP/redirects www y sin www, HTML inicial/hidratado, robots.txt, sitemap.xml, X-Robots-Tag, CDN/WAF y activos. | No declarar acciones externas realizadas. Search Console/Bing/GBP/IndexNow requieren un encargo separado; no se ejecutaron. |
| H07 / media | `/terms` contiene modal con contenido vacío en fuente inspeccionada; `/politicas`, páginas legales, cookies, aliados y seguridad sin metadata específica detectada. | Legal/producto deben decidir documentos públicos vigentes y si cada ruta tiene utilidad de búsqueda independiente. | Mantener REVIEW; no tocar contenido, aceptación legal, formularios ni canonicalizar documentos diferentes por su nombre. |
| H08 / media | page.tsx bajo resources/animaciones y popUps/banner crean rutas potenciales; rutas de carga, documentos, sesión y usuario heredan SEO raíz en fuente. | Producto debe confirmar política noindex propuesta y exposición deliberada de pantallas utilitarias. Verificar metadatos desplegados sin entrar a cuentas ni usar tokens reales. | No alterar guards, auth o permisos. Noindex es una política SEO propuesta y no una medida de seguridad. |

## Criterio de cierre

Registrar evidencia aprobada y responsable antes de cambiar cualquier dato REVIEW. Si no hay respaldo, conservarlo como no verificado y evitar usarlo en nuevos metadatos/schema. Esta ronda cierra la auditoría documental, no estas decisiones ni la remediación técnica.

## Continuidad R3 (2026-10-29)

H01-H08 siguen abiertos. No se cambiaron claims, contactos, schema, ofertas, documentos legales, guards ni politicas de rutas REVIEW. Se conservaron las diez URLs REVIEW ya presentes en sitemap; definir su retirada o aprobacion requiere decision pendiente H03/H07. La eliminacion global de lastModified solo retira fechas no acreditadas; no cambia pertenencia REVIEW.

H06 sigue pendiente: no se ejecuta build que pueda cargar archivos de entorno ni validacion desplegada. Tipos y salida aislada de generadores no prueban HTML final. Quedan fuentes metadata concurrentes en inicio/servicios y canonical raiz heredable. H08 impide aplicar noindex o heredar nuevos canonicals hacia pantallas operativas sin resolver su alcance. No se elimina SearchAction existente: restriccion documental anterior preservada; no se agrega otro. Detalle en ROUND_3_TECHNICAL_FOUNDATION.md.


## Estado R4 (2026-10-29)

H01-H08 siguen abiertos. R4 cambia exclusivamente etiquetas metadata no REVIEW e IDs/URLs tecnicas de entidades y breadcrumbs. Preserva exactamente datos de contacto/perfiles/FAQ/SearchAction de heads, datos de direccion del layout y todo HomePageClient. La restriccion de componentes impide retirar su next/head. H06 requiere HTML inicial/hidratado y HTTP desplegado; no se ejecuto build por potencial carga de entorno/operaciones. Runner R3 reporta build y BODY PASS; ese resultado no prueba R4. No se hicieron acciones externas.


## Estado R5 (2026-10-29)

H01-H08 siguen abiertos. Se conserva page.tsx de Impugnacion completo, incluido next/head, FAQ, LegalService y seccion sr-only. No se trasladan sus claims a nuevo schema.

| ID / prioridad | Evidencia en src/app/Servicios/Impugnacion/page.tsx | Revision necesaria; no modificar |
| --- | --- | --- |
| H09 / alta | Estadisticas 92%, +2.300 casos, 48h, 4.8 estrellas, 68% de multas con errores; miles de conductores. | Aportar fuente, muestra, periodo, metodologia y significado; no convertir a AggregateRating/Review ni resultados garantizados. |
| H10 / alta | Sin costo si no avanzas; pago solo si hay meritos; analisis en 24 horas / siguiente dia habil frente a promedio 48h; descubrelo en minutos. | Comercial/legal debe acreditar condiciones, tiempos y coherencia; no tocar precios, diagnosticos ni pagos. |
| H11 / alta | Errores que invalidan multa; reporte ejecutable/plazos; jurisprudencia en tiempo real; experiencia juridica, revision legal de cada caso y seguridad de nivel bancario. | Responsables deben acreditar alcance juridico, fuentes, capacidad operativa, credenciales y controles. No cambiar copy ni flujos. |
| H12 / alta | FAQ cliente sobre vias administrativas/judiciales y autoridades; LegalService con agencias; sr-only con abogados, Softcorp y fundador. | Revisar exactitud y correspondencia del schema con contenido accesible, identidad y afiliaciones H01/H05. No retirar ni ampliar sin resolver REVIEW. |

H06: verificar HTML inicial/hidratado por concurrencia Metadata API/next/head y grafo nuevo/LegalService antiguo. No se declara unicidad ni compatibilidad enriquecida. No build en R5 por posible carga de entorno/modulos operativos; no se leen credenciales. Detalle en ROUND_5_IMPUGNACION.md.


## Estado R6 (2026-10-29)

H01-H12 siguen abiertos. H04: Offer InStock/USD existente en PermisoSalida no se modifica. H05: FAQ/LegalService y sr-only completos preservados.

| ID | Evidencia local en PermisoSalida/page.tsx | Revision necesaria; no modificar |
| --- | --- | --- |
| H13 / alta | 98% documentos validos, +1.200 permisos, 24h promedio, 4.9 estrellas, miles de familias y 35% de permisos notariales observados. | Acreditar fuente, muestra, periodo y significado; no crear ratings/reviews ni garantias. |
| H14 / alta | Formato legal garantizado, texto exacto para notaria/juzgado, ruta notarial/judicial, deteccion automatica de inconsistencias y actualizacion normativa continua. | Responsable legal/producto debe validar alcance y correspondencia con capacidad real; no alterar diagnostico ni flujo. |
| H15 / alta | Cifrado de extremo a extremo, soporte de abogados, validacion profesional, IA, firma electronica, 24/7 y entrega inmediata despues del pago en FAQ; afiliacion Softcorp/fundador en sr-only. | Acreditar controles, disponibilidad, condiciones, credenciales e identidad H01/H05; no trasladar a nuevo schema. |

H06: verificar HTML inicial/hidratado por metadata y breadcrumbs concurrentes. H08: nuevo layout de landing se hereda en cuatro subrutas operativas; canonical/schema y robots heredados requieren decision de alcance/noindex separada, sin alterar guards o flujos. No build R6 por posible carga de entorno y modulos operativos; no lectura de credenciales ni acciones externas.


## Estado R7 (2026-10-29)

H01-H15 siguen abiertos. H04: Offer InStock/USD de Marcas intacto. H05: FAQ/LegalService y contenido sr-only intactos. H16 / alta: Marcas/page.tsx contiene busqueda fonetica/examen de antecedentes en SENADI, preparacion/presentacion y monitoreo hasta concesion; FAQ sobre nombre comercial, logo, eslogan y revision profesional; sr-only atribuye Softcorp/fundador. Responsable legal/producto debe acreditar alcance, distinciones de signos y capacidad real, sin inferir afiliacion con SENADI ni garantizar concesion. No modificar ni trasladar estos claims al nuevo schema. H06: validar HTML inicial/hidratado por concurrencia metadata y grafos. H08: RegistroMarca y MarcasDashboard heredan metadata/schema; noindex y alcance requieren decision separada sin alterar flujos. No build R7 por posible carga de entorno/modulos operativos. Sin credenciales ni acciones externas.


## Estado R8 (2026-10-29)

H01-H16 siguen abiertos. H04: AggregateOffer SAS ligado a minPrice se conserva exactamente; R8 no agrega ofertas ni precios. H17 / alta: SAS/page.tsx publica clasificacion de actividad/participantes, determinacion de ruta operativa, preparacion/seguimiento del expediente y revision profesional cuando corresponde; FAQ explica que diagnostico no constituye empresa y contempla revision adicional. Responsable legal/producto debe acreditar alcance y correspondencia real sin alterar copy ni diagnostico. H05: LegalService/FAQ/breadcrumb cliente intactos. H06: validar metadata concurrente y grafo inicial/hidratado; no se declara unicidad. H03: antigua constitucion sigue REVIEW. Sin build por posible carga de entorno/modulos operativos; sin acciones externas.


## Estado R9 (2026-10-29)

La instruccion explicita ROUND 9 autoriza aplicar noindex solo a PRIVATE/UTILITY con evidencia; resuelve el alcance H08 para las 38 paginas identificadas en ROUTE_INDEXABILITY_MATRIX y ROUND_9_INDEXABILIDAD. No es aprobacion de exposicion publica ni auditoria de auth. /deleteCuenta queda REVIEW H07/H08 porque contiene instrucciones publicas de eliminacion de datos, sin operacion privada acreditada. H03/H07 restantes y H01-H06/H09-H17 siguen abiertos. H06 requiere HTTP/HTML inicial e hidratado y X-Robots-Tag sin usar cuentas/tokens reales. Schema de landing heredado en subrutas de Marcas/Permiso sigue intacto y pendiente, aunque robots y canonical de Metadata API ya se sobrescriben.


## Estado R10 (2026-10-29) ? vigente

H01-H05/H09-H17 siguen abiertos: Organization repetidas con contactos/perfiles/identidad, Service generico/FAQ del catalogo, LegalService/Offer/AggregateOffer/FAQ/breadcrumbs cliente y schema de guia permanecen intactos. Limpiar schema cliente exige tocar BODY protegido: documentado, no realizado. R10 autoriza retirar SearchAction fuera de BODY; no autoriza borrar otros campos REVIEW. H06: falta validar HTML inicial/hidratado; seis descendientes noindex de Marcas/Permiso siguen heredando grafo de landing. No se declara unicidad global ni hechos empresariales acreditados.

Cierre, archivos exactos, evidencia y riesgos: [ROUND_10_STRUCTURED_DATA.md](ROUND_10_STRUCTURED_DATA.md). Los estados anteriores se conservan como registro historico.

## Estado R11 (2026-10-29) - vigente

Se conservan todos los REVIEW y la resolucion parcial H08 de R9. H06 sigue pendiente: HTTP/redirects, HTML inicial/hidratado, robots y sitemap desplegados, X-Robots-Tag y acceso real CDN/WAF para Googlebot, Bingbot y OAI-SearchBot. La prueba aislada local no resuelve H06. GPTBot mantiene su permiso independiente de entrenamiento; no se cambia esa politica para habilitar Search. IndexNow pendiente del responsable: clave real, publicacion/verificacion del archivo en host canonico y envio autorizado de URLs aprobadas con registro de respuesta; no buscar credenciales, crear placeholders ni enviar rutas REVIEW/privadas por defecto. Sin acciones Search Console/Bing/GBP/IndexNow. Detalle y riesgo restante: [ROUND_11_SEARCH_AI.md](ROUND_11_SEARCH_AI.md).

## Estado R12 (2026-10-29) - vigente

REVIEW se conserva sin modificaciones de datos/rutas: H01/H02 identidad, contactos/perfiles y sede; H03/H07 politicas de rutas ambiguas y legales; H04 ofertas; H05/H09-H17 claims, FAQ y guia. H06 incluye metadata efectiva inicial/hidratada, fuentes next/head concurrentes, canonicals raiz heredados en rutas sin override y Twitter heredado de raiz en guia, entidades duplicadas, schema de landing en seis subrutas noindex y entrega HTTP del logo. Solo se corrigen dimensiones sociales de raiz/helper, fuera de datos REVIEW. No se realizan acciones externas.

Cierre, archivos exactos y limites: [ROUND_12_GLOBAL_CONSISTENCY.md](ROUND_12_GLOBAL_CONSISTENCY.md).


## Estado R13 (2026-10-29) - vigente

R13 no levanta REVIEW: 18 rutas con canonical raiz heredado (incluida AsesoriaLegal redirect), diez pertenencias REVIEW de sitemap, cinco imports next/head y grafos heredados requieren las decisiones ya registradas. H02/H03/H07 impiden elegir nuevos canonicals/politicas para esas rutas; H01/H02/H04/H05/H09-H17 preservan datos y claims; H06 exige HTTP/HTML inicial e hidratado, cabeceras y acceso real. Seis descendientes noindex heredan schema de landing. No modificar componentes/BODY para resolverlo. H08 conserva alcance R9; sin acciones externas.

Cierre, archivos exactos y evidencia: [ROUND_13_ADVERSARIAL_AUDIT.md](ROUND_13_ADVERSARIAL_AUDIT.md). Los estados anteriores son historicos.

## Estado R14 (2026-10-29) - cierre documental vigente

REVIEW = documentar y no modificar. R14 no levanta ni resuelve datos REVIEW. H01/H02 requieren respaldo de legal/marca/operaciones sobre identidad, relacion Softcorp, contactos, perfiles y sede. H03/H07 y residual H08 requieren decision de producto/legal por ruta; H04/H05/H09-H17 requieren respaldo comercial y profesional legal de ofertas, cifras, tiempos, garantias, FAQ, guia y capacidades. Responsables requeridos, no asignados ni aprobaciones recibidas. Registrar por decision: persona responsable, fecha, fuente verificable, alcance y autorizacion posterior.

H08 conserva solo el alcance resuelto R9: 38 paginas noindex; no acredita seguridad ni aprueba exposicion publica. /deleteCuenta sigue REVIEW. H06 permanece pendiente de HTTP, redirects, cabeceras, HTML inicial/hidratado, robots/sitemap desplegados, activos y CDN/WAF. La evidencia local no resuelve esa validacion.

Persisten 18 rutas con canonical raiz heredado (incluida AsesoriaLegal redirect), diez pertenencias REVIEW de sitemap, cinco imports next/head y schema antiguo/duplicado. Seis descendientes noindex heredan grafo de landing. Contacto y guia conservan condiciones H02/H05; no se consideran propuestas implementadas. No tocar componentes/BODY para corregirlo en este alcance.

El feedback recibido del runner corresponde a R13: build/BODY/allowlist PASS, real project UNTOUCHED; no es un build R14 ni evidencia de produccion. R14 solo cambia los cuatro Markdown declarados en [CHANGES_LOG.md](CHANGES_LOG.md); evidencia y limites en [VALIDATION_RESULTS.md](VALIDATION_RESULTS.md). Las acciones humanas/externas estan separadas en [MANUAL_ACTIONS.md](MANUAL_ACTIONS.md), todas pendientes. No se realizaron despliegue, Search Console, Bing, GBP ni IndexNow. Cierre documental completo; remediacion global, indexacion y decisiones humanas no acreditadas.