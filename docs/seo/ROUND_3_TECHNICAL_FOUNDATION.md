# ROUND 3 - FUNDACION SEO TECNICA

Fecha: 2026-10-29. Aplicado exclusivamente a la copia shadow. No se uso Git. No se leyeron ni crearon archivos de entorno o credenciales; no se instalaron dependencias ni se cambiaron rutas, APIs, auth, backend, precios o flujos.

## Archivos exactos cambiados y razon

| Archivo | Cambio / razon |
| --- | --- |
| `src/lib/seo/config.ts` (nuevo) | Dominio canonico compartido y helper Metadata tipado para inicio/catalogo; canonical absoluto y titulo absoluto; OG/Twitter coherentes sin nuevos claims ni imagenes sin verificar. |
| `src/app/layout.tsx` | Sustituye constante local de dominio por import compartido; metadataBase conserva el mismo valor. JSX, estilos, schema y comportamiento intactos. |
| `src/app/(public)/page.tsx` | Metadata de inicio segun matriz: NoPay LegalTech Ecuador. Conserva import de HomePageClient y funcion de renderizado. |
| `src/app/Servicios/page.tsx` | Import/export exclusivamente metadata autorizados por regla 12A. Titulo/descripcion y canonical del catalogo. Misma funcion Page que devuelve ServiciosPageClient. |
| `src/app/Servicios/head.tsx` | Retira title/meta/link migrados a Metadata API para evitar dos fuentes locales; conserva los cuatro scripts JSON-LD REVIEW sin modificar sus datos. |
| `src/app/robots.ts` | Reutiliza dominio, import de tipo y regla explicita OAI-SearchBot allow /. Mantiene comodin y todas las reglas previas; sin bloqueos. |
| `src/app/sitemap.ts` | Reutiliza dominio; agrega SAS y retira AsesoriaLegal (redirect observado); elimina lastModified no editorial. Conserva pertenencias REVIEW previas. |
| `docs/seo/SEO_MASTER_AUDIT.md` | Anexo R3 con estado actual y remediacion parcial. |
| `docs/seo/ROUTE_INDEXABILITY_MATRIX.md` | Anexo R3 con pertenencias sitemap y canonicals implementados, sin reescribir inventario historico. |
| `docs/seo/FACTS_VERIFIED.md` | Evidencia local F18-F22 y limites. |
| `docs/seo/METADATA_MATRIX.md` | Distingue las dos filas implementadas de las seis propuestas. |
| `docs/seo/HUMAN_REVIEW_REQUIRED.md` | Conserva H01-H08 abiertos y precisa limites de R3. |
| `docs/seo/ROUND_3_TECHNICAL_FOUNDATION.md` (nuevo) | Este cierre, archivos exactos, evidencia y riesgo restante. |

ENTITY_STRATEGY y STRUCTURED_DATA_MATRIX permanecen como propuestas de ronda 2, sin implementacion de grafo nuevo ni cambios a sus archivos.

## Evidencia y comprobaciones

- `node node_modules/typescript/bin/tsc --noEmit --incremental false --pretty false`: PASS, codigo de salida 0. Se usaron imports relativos porque la configuracion actual de alias no resolvia el nuevo helper; tsconfig no fue modificado.
- Ejecucion aislada en Node con TypeScript transpileModule y vm, sin cargar la aplicacion: PASS. Sitemap de 18 URLs unicas; cada URL tiene page.tsx existente; host exacto https://nopaylegal.com; SAS presente; AsesoriaLegal ausente; ninguna entrada lastModified.
- Mismo chequeo: robots referencia https://nopaylegal.com/sitemap.xml; permite OAI-SearchBot; no contiene disallow. Se conserva politica GPTBot independiente.
- Mismo chequeo: canonical = OG URL; title.absolute = OG title; descripciones Twitter/metadata iguales en el helper para las dos rutas admitidas.
- Comprobacion de fuente: funciones HomePage y Page conservan exactamente su retorno de cliente; head de catalogo conserva cuatro scripts y no conserva title/canonical paralelos.
- No se ejecuto next build: puede cargar archivos de entorno e importar modulos operativos. No se inicio servidor, navegador ni flujos de usuario. No se acredita equivalencia visual mediante captura: el alcance de edicion se limita a metadata/imports, conservando los retornos de componentes y JSX raiz.

## Sitemap y REVIEW

Sitemap = ocho landings candidatas publicas (inicio, catalogo, cuatro servicios principales, guia, contacto) mas diez pertenencias REVIEW heredadas. No se agregaron rutas utilitarias ni se trato el inventario de 63 paginas como lista de inclusion. Retirar o aprobar las diez rutas REVIEW contradiria la instruccion de dejarlas sin decidir: se conserva su pertenencia y sus valores priority/changeFrequency existentes. Eliminar fechas generadas al ejecutar el sitemap no altera pertenencia ni acredita cambios editoriales. La antigua constitucion permanece por H03; no se redirige ni se fusiona con SAS.

H01 identidad, H02 contactos/perfiles, H03 servicios ambiguos, H04 ofertas, H05 contenido juridico/schema, H06 despliegue, H07 documentos/rutas publicas y H08 pantallas operativas siguen pendientes. No se publico ningun dato empresarial nuevo ni se modificaron los bloques JSON-LD existentes. No se inventaron Offer, Review, AggregateRating, SearchAction, claves IndexNow, tags especiales de IA o redirecciones de infraestructura. SearchAction preexistentes siguen pendientes por las restricciones documentales.

## Riesgo restante

La fundacion se mejora parcialmente; no se declara SEO global resuelto. Se conservan el canonical raiz heredable, metadata antigua de otras landings, head/next/head de inicio y servicios y grafos contradictorios/no verificados. Las otras seis filas de metadata siguen propuestas. Agregar layouts con canonicals en servicios tambien afectaria descendientes H08: debe resolverse alcance por pagina antes de hacerlo. No se aplico noindex H08 ni se modificaron politicas de rutas REVIEW por herencia deliberada de nuevos layouts. El helper se limita expresamente a inicio/catalogo.

Falta comprobar HTTP, HTML inicial/hidratado, duplicados efectivos, canonical final, activos sociales, X-Robots-Tag, robots/sitemap desplegados y CDN/WAF. Tipos y generadores locales no acreditan indexacion, accesibilidad efectiva para bots, posicionamiento ni resultados enriquecidos. No se realizaron acciones en Search Console, Bing, GBP o IndexNow; no hubo despliegue.
