# ROUND 10 — Structured data

Fecha: 2026-10-29. Trabajo exclusivo en copia shadow; sin Git, entorno/credenciales, dependencias, flujos ni acciones externas.

## Resultado y limites

Consolidacion tecnica parcial: un generador tipado sirve los cuatro grafos Service/BreadcrumbList, conservando exactamente nombres, tipos, IDs, provider, URLs, contexto Ecuador y posiciones anteriores. No agrega entidades ni claims. Cada landing mantiene su Metadata API y su JSX servidor. El catalogo conserva su BreadcrumbList Inicio → Servicios con ID canonical y su schema REVIEW; no se altera Servicios/page.tsx ni ServiciosPageClient.

El layout raiz ahora define realmente Organization #organization y WebSite #website mediante constantes compartidas; WebSite referencia publisher #organization y usa URL raiz con barra. En la fuente recibida faltaban esos IDs/publisher en el layout, pese a la descripcion historica R4. Se corrige la discrepancia sin modificar campos empresariales existentes.

Se retiran los dos potentialAction/SearchAction: layout raiz y head publico. Es una correccion SEO invisible fuera del BODY protegido, autorizada expresamente por R10; no modifica una funcion de busqueda. No se agregan Offer, AggregateOffer, AggregateRating, Review, SearchAction, personas, contactos, sedes, fechas, precios ni placeholders. La prohibicion no se interpreta como permiso para borrar datos REVIEW preexistentes.

## Archivos exactos cambiados

| Archivo | Motivo |
| --- | --- |
| `src/lib/seo/structured-data.ts` (nuevo) | Generador tipado compartido de Service y BreadcrumbList para las cuatro rutas propietarias. |
| `src/app/layout.tsx` | IDs de Organization/WebSite, publisher, URL de WebSite y retirada de SearchAction; BODY identico. |
| `src/app/(public)/head.tsx` | Retirada exclusiva de SearchAction; Organization, contactos y FAQ intactos. |
| `src/app/Servicios/Impugnacion/layout.tsx` | Consumir generador compartido con salida identica. |
| `src/app/Servicios/PermisoSalida/layout.tsx` | Consumir generador compartido con salida identica. |
| `src/app/Servicios/Marcas/layout.tsx` | Consumir generador compartido con salida identica. |
| `src/app/Servicios/ConstitucionSAS/layout.tsx` | Consumir generador compartido con salida identica. |
| `docs/seo/ROUND_10_STRUCTURED_DATA.md` (nuevo) | Cierre, evidencia, alcance y riesgos de esta ronda. |
| `docs/seo/STRUCTURED_DATA_MATRIX.md` | Estado vigente de nodos, duplicaciones y exclusiones. |
| `docs/seo/ENTITY_STRATEGY.md` | Relaciones implementadas y limites REVIEW. |
| `docs/seo/FACTS_VERIFIED.md` | Evidencia local R10 y discrepancia del registro historico. |
| `docs/seo/HUMAN_REVIEW_REQUIRED.md` | Limpieza pendiente sin tocar BODY ni datos REVIEW. |
| `docs/seo/SEO_MASTER_AUDIT.md` | Estado parcial A05/A08 y enlace al cierre. |

## Evidencia y validacion

- `node node_modules/typescript/bin/tsc --noEmit --incremental false`: PASS, exit 0. Sin instalar dependencias ni ejecutar build que pudiera cargar entorno/modulos operativos.
- Comparacion SHA-256 contra instantanea en memoria previa: 177 archivos src existentes intactos; solo los seis archivos src existentes de la tabla cambiaron. Un nuevo helper src. Todos los page.tsx, clientes, componentes visuales, estilos, APIs y flujos conservados.
- Evaluacion aislada con TypeScript y VM: salida JSX/JSON-LD y export metadata de los cuatro layouts identica antes/despues. Children preservado. Grafo JSON serializable, mismas referencias provider, IDs y breadcrumbs consecutivos.
- BODY del layout raiz comparado literalmente: PASS. Comparacion profunda de sus dos schemas: solo cambian IDs/publisher/URL y se retira potentialAction; direccion, logo y demas campos REVIEW intactos.
- Comparacion profunda del JSON-LD del head publico: solo se retira potentialAction; contactos, sameAs y FAQ intactos.
- Busqueda estatica en src de SearchAction, AggregateRating y tipo Review: sin coincidencias (rg exit 1 significa sin resultados). No equivale a inspeccion del HTML desplegado.
- El archivo temporal usado para la comparacion se elimino al finalizar; no forma parte de los cambios finales. Sin build R10, validadores externos, navegador ni inspeccion de produccion. El feedback recibido registra build/BODY/allowlist PASS de R9, no de R10.

## REVIEW y riesgo restante

H01/H02: Organization sigue repetida en root head, public head, catalogo y HomePageClient, con perfiles/contactos/identidad no acreditados y logos con www. El ID compartido no certifica esos datos ni resuelve contradicciones. No se borra ningun bloque REVIEW para simular una entidad minima limpia.

H04/H05/H09-H17: LegalService, Offer de Marcas/Permiso, AggregateOffer SAS, FAQ y breadcrumbs cliente antiguos permanecen intactos. Su retirada exige tocar paginas/BODY protegido o datos REVIEW; se documenta y no se hace. Lo mismo aplica a Article/ItemList/FAQ/breadcrumb de la guia y al Service generico/FAQ REVIEW del catalogo. No hay nuevos ratings o reseñas.

H06: pendiente HTML inicial/hidratado y validacion desplegada de IDs, unicidad y correspondencia visible. Los seis descendientes noindex de Marcas/Permiso siguen heredando Service/BreadcrumbList del layout padre; noindex no elimina JSON-LD. Aislarlo exigiria reestructurar insercion de schema o tocar BODY protegido, por lo que queda documentado sin cambios. No se declara grafo global limpio ni elegibilidad enriquecida, indexacion, ranking o citacion por ChatGPT. No se realizaron acciones en Search Console, Bing, GBP o IndexNow.
