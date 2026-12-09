# KEYWORD INTENT MAP — NoPay LegalTech Ecuador

Fecha: 2026-10-29. Ronda 2, estrategia documental. No implementado. Las consultas son hipótesis semánticas del encargo y las rutas existentes: no se midieron demanda, volumen, dificultad ni rankings. P1/P2 expresan orden de trabajo, no potencial comercial medido.

## Propiedad de intención

| Prioridad / ruta propietaria | Intención / consulta principal | Variantes del grupo | Límite |
| --- | --- | --- | --- |
| P1 `/` | Marca/categoría: NoPay LegalTech / LegalTech Ecuador | NoPay Ecuador; plataforma LegalTech Ecuador | Identidad, categoría y país; no apropiarse de cada trámite. |
| P1 `/Servicios` | Catálogo: servicios legales digitales Ecuador | servicios legales online Ecuador; trámites legales digitales Ecuador | Exploración de servicios; no duplicar títulos especializados. |
| P1 `/Servicios/Impugnacion` | Servicio: impugnar multas Ecuador | impugnar multa de tránsito Ecuador; impugnación de multas Ecuador; NoPay multas | Sin garantías de anulación, elegibilidad o éxito. |
| P1 `/Servicios/PermisoSalida` | Servicio: permiso salida menores Ecuador | permiso de salida del país para menores Ecuador; NoPay permiso de salida | No equiparar preparación documental con emisión de autorización. |
| P1 `/Servicios/Marcas` | Servicio: registro marcas Ecuador | registrar marca Ecuador; registro de marca en Ecuador; NoPay marcas | Sin garantía de concesión ni afiliación oficial. |
| P1 `/Servicios/ConstitucionSAS` | Servicio: constituir SAS Ecuador | crear SAS Ecuador; constitución de SAS Ecuador; NoPay SAS | Única propietaria SAS, aunque la ruta antigua esté en sitemap. |
| P2 `/guia-legal-ecuador` | Informativa: guía legal Ecuador | guía de trámites legales Ecuador; información de trámites legales Ecuador | Orientación general, sin disputar intención transaccional. H05. |
| P2 `/contacto` | Navegacional: contacto NoPay | contactar NoPay; NoPay contacto Ecuador | Sin posicionamiento de sede, teléfono o domicilio no confirmado. H02. |

## Consultas condicionadas y canibalización

| Grupo | Tratamiento | REVIEW |
| --- | --- | --- |
| Cómo impugnar, requisitos de permiso, cómo registrar una marca, qué es una SAS | La guía orienta; la landing conserva propiedad del servicio. No crear URLs ni repetir su título transaccional en la guía. | H05: revisar exactitud y correspondencia visible antes de usar detalles legales en metadata/schema. No redactar respuestas nuevas. |
| Precio, costo, plazos, requisitos específicos y resultados | No incluir cifras, disponibilidad, garantías o fechas sin respaldo. | H04-H05; no consultar backend/precios para resolver SEO. |
| Multas ANT/EMOV/AMT/ATM/CTE y Quito/Cuenca/Guayaquil | Mantener grupo en Impugnacion; no crear landings locales ni inferir cobertura, sedes o afiliaciones por keywords existentes. | H02/H05. |
| Constitución de empresas, propiedad intelectual, documentos, inmuebles, matriculación y migración | No ampliar oferta ni asignar nueva propiedad; mantener rutas ambiguas en REVIEW. SAS no pasa a ConstitucionEmpresasPage; Marcas no absorbe toda propiedad intelectual. | H03. |
| Login, pagos, diagnósticos, dashboards, tokens y pantallas auxiliares | Sin intención de adquisición; NOINDEX propuesto según inventario. | H08; noindex no sustituye autenticación. |
| Mejor, #1, líder, oficial, expertos certificados, éxito garantizado | Excluir de propuestas: sin evidencia acreditada. | H01/H05. |

## Aplicación y evaluación posterior

Usar [METADATA_MATRIX.md](METADATA_MATRIX.md) para diferenciar título y descripción por propietario. No se propone meta keywords, texto oculto, nuevos enlaces o cambios visibles. Mencionar un servicio en inicio o guía no prueba canibalización: el problema requiere intención equivalente y evidencia real de URLs compitiendo.

El catálogo ya enlaza las cuatro landings (`src/app/Servicios/ServiciosPageClient.tsx:54-100`). La estrategia no requiere editar navegación. Una futura validación autorizada podrá contrastar consulta y URL de destino por grupos de marca, catálogo, servicio e información. No se consultó Search Console, Bing, GBP, IndexNow ni herramientas de keywords.

## Evidencia y cierre

Archivo creado: `docs/seo/KEYWORD_INTENT_MAP.md`. Razón: fijar propietarios y límites antes de implementar. Evidencia: encargo, F01/F03/F07 de [FACTS_VERIFIED.md](FACTS_VERIFIED.md), catálogo citado y las rutas de [ROUTE_INDEXABILITY_MATRIX.md](ROUTE_INDEXABILITY_MATRIX.md). Los IDs H remiten a [HUMAN_REVIEW_REQUIRED.md](HUMAN_REVIEW_REQUIRED.md); todos permanecen abiertos. Riesgos: demanda no medida, claims jurídicos sin acreditar y despliegue no comprobado (H06). Solo documentación; ninguna política aplicada.
