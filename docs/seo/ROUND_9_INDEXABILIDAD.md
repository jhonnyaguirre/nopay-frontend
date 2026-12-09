# ROUND 9 - INDEXABILIDAD

Fecha: 2026-10-29. Solo copia shadow; sin Git.

## Resultado y criterio

R9 implementa noindex/follow en 38 paginas PRIVATE/UTILITY mediante 22 layouts servidor que solo devuelven children. privateUtilityMetadata declara robots generico y googleBot con index:false/follow:true y alternates.canonical:null para retirar el canonical heredado sin apuntar a otra landing. Las seis rutas propietarias conservan su metadata. Sitemap (18 URLs) y robots.ts permanecen intactos; ninguna ruta aplicada esta en sitemap y no se bloquea su rastreo.

La orden R9 autoriza el alcance claro de H08. Se inspeccionaron las paginas y referencias locales sin ejecutar sesiones, pagos, diagnosticos o APIs. La ausencia de intencion publica se acredita por paneles, formularios de cuenta/tramite, estado transaccional, parametros y componentes auxiliares; no se infiere solo del slug. Los layouts adicionales no envuelven el BODY ni ejecutan modulos operativos.

## Evidencia y cobertura exacta

| Ruta/patron | Fuente inspeccionada | Evidencia local | Layout nuevo |
| --- | --- | --- | --- |
| `/admin/casos` | `src/app/admin/(panel)/casos/page.tsx` | Administracion: casos, detalle por tipo/id, panel o adminLogin; layout admin cubre ambos grupos | `src/app/admin/layout.tsx` |
| `/admin/casos/[tipo]/[id]` | `src/app/admin/(panel)/casos/[tipo]/[id]/page.tsx` | Administracion: casos, detalle por tipo/id, panel o adminLogin; layout admin cubre ambos grupos | `src/app/admin/layout.tsx` |
| `/admin/dashboard` | `src/app/admin/(panel)/dashboard/page.tsx` | Administracion: casos, detalle por tipo/id, panel o adminLogin; layout admin cubre ambos grupos | `src/app/admin/layout.tsx` |
| `/admin/login` | `src/app/admin/(auth)/login/page.tsx` | Administracion: casos, detalle por tipo/id, panel o adminLogin; layout admin cubre ambos grupos | `src/app/admin/layout.tsx` |
| `/CargaDocumentosPorServicio` | `src/app/CargaDocumentosPorServicio/page.tsx` | Wrapper de carga de documentos por identificadores de usuario/servicio | `src/app/CargaDocumentosPorServicio/layout.tsx` |
| `/dashboard` | `src/app/(protected)/dashboard/page.tsx` | Dashboard Protegido; pantalla de panel, sin contenido de captacion | `src/app/(protected)/dashboard/layout.tsx` |
| `/documentos` | `src/app/documentos/page.tsx` | Carga de documentos; getWizardToken y SessionWizardData | `src/app/documentos/layout.tsx` |
| `/login` | `src/app/login/page.tsx` | Formulario de acceso, registro o recuperacion de credenciales | `src/app/login/layout.tsx` |
| `/login/RecuperarPassword` | `src/app/login/RecuperarPassword/page.tsx` | Formulario de acceso, registro o recuperacion de credenciales | `src/app/login/layout.tsx` |
| `/login/RegistroPage` | `src/app/login/RegistroPage/page.tsx` | Formulario de acceso, registro o recuperacion de credenciales | `src/app/login/layout.tsx` |
| `/logInSocio` | `src/app/logInSocio/page.tsx` | Formulario de acceso, registro o recuperacion de credenciales | `src/app/logInSocio/layout.tsx` |
| `/mantenimiento-documentos` | `src/app/mantenimiento-documentos/page.tsx` | Paneles Documentos/Servicios/Asignacion y getWizardToken | `src/app/mantenimiento-documentos/layout.tsx` |
| `/pago` | `src/app/pago/page.tsx` | PagoInner, ResultadoPagoInner o ResumenPagoInner; estado/resultado transaccional | `src/app/pago/layout.tsx` |
| `/pago/resultadoPago` | `src/app/pago/resultadoPago/page.tsx` | PagoInner, ResultadoPagoInner o ResumenPagoInner; estado/resultado transaccional | `src/app/pago/layout.tsx` |
| `/popUps/banner` | `src/app/popUps/banner/page.tsx` | PopupInicial con estado de apertura y animacion; componente auxiliar | `src/app/popUps/banner/layout.tsx` |
| `/register-form` | `src/app/register-form/page.tsx` | Formulario operativo de citaciones; SessionWizardData y getWizardToken | `src/app/register-form/layout.tsx` |
| `/resources/animaciones/AsesoriaLegal` | `src/app/resources/animaciones/AsesoriaLegal/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/ConstitucionEmpresas` | `src/app/resources/animaciones/ConstitucionEmpresas/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/DocumentosLegales` | `src/app/resources/animaciones/DocumentosLegales/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/Impugnacion` | `src/app/resources/animaciones/Impugnacion/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/Inmuebles` | `src/app/resources/animaciones/Inmuebles/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/Marcas` | `src/app/resources/animaciones/Marcas/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/matriculacion` | `src/app/resources/animaciones/matriculacion/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/PermisoSalida` | `src/app/resources/animaciones/PermisoSalida/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/resources/animaciones/PropiedadIntelectual` | `src/app/resources/animaciones/PropiedadIntelectual/page.tsx` | Overlay animado reutilizable, useState/motion y pasos de simulacion; no landing independiente | `src/app/resources/animaciones/layout.tsx` |
| `/restablecer/[token]` | `src/app/restablecer/[token]/page.tsx` | Formulario de acceso, registro o recuperacion de credenciales | `src/app/restablecer/layout.tsx` |
| `/resumenPago` | `src/app/resumenPago/page.tsx` | PagoInner, ResultadoPagoInner o ResumenPagoInner; estado/resultado transaccional | `src/app/resumenPago/layout.tsx` |
| `/SasInvitacion/[token]` | `src/app/SasInvitacion/[token]/page.tsx` | Invitacion SAS parametrizada por token; formulario de participantes | `src/app/SasInvitacion/layout.tsx` |
| `/Servicios/Marcas/MarcasDashboard` | `src/app/Servicios/Marcas/MarcasDashboard/page.tsx` | Formulario, diagnostico, edicion o dashboard operativo de servicio; estado de tramite/sesion | `src/app/Servicios/Marcas/MarcasDashboard/layout.tsx` |
| `/Servicios/Marcas/RegistroMarca` | `src/app/Servicios/Marcas/RegistroMarca/page.tsx` | Formulario, diagnostico, edicion o dashboard operativo de servicio; estado de tramite/sesion | `src/app/Servicios/Marcas/RegistroMarca/layout.tsx` |
| `/Servicios/PermisoSalida/EditarPermisoDialog` | `src/app/Servicios/PermisoSalida/EditarPermisoDialog/page.tsx` | Formulario, diagnostico, edicion o dashboard operativo de servicio; estado de tramite/sesion | `src/app/Servicios/PermisoSalida/EditarPermisoDialog/layout.tsx` |
| `/Servicios/PermisoSalida/PermisoSalidaDiagnostico` | `src/app/Servicios/PermisoSalida/PermisoSalidaDiagnostico/page.tsx` | Formulario, diagnostico, edicion o dashboard operativo de servicio; estado de tramite/sesion | `src/app/Servicios/PermisoSalida/PermisoSalidaDiagnostico/layout.tsx` |
| `/Servicios/PermisoSalida/PermisoSalidaProceso` | `src/app/Servicios/PermisoSalida/PermisoSalidaProceso/page.tsx` | Formulario, diagnostico, edicion o dashboard operativo de servicio; estado de tramite/sesion | `src/app/Servicios/PermisoSalida/PermisoSalidaProceso/layout.tsx` |
| `/Servicios/PermisoSalida/PermisosSalidaDashboard` | `src/app/Servicios/PermisoSalida/PermisosSalidaDashboard/page.tsx` | Formulario, diagnostico, edicion o dashboard operativo de servicio; estado de tramite/sesion | `src/app/Servicios/PermisoSalida/PermisosSalidaDashboard/layout.tsx` |
| `/Usuario/SasDashboard` | `src/app/Usuario/SasDashboard/page.tsx` | Panel/proceso de usuario; SessionWizardData, SessionPaymentManager o getWizardToken | `src/app/Usuario/layout.tsx` |
| `/Usuario/SasProceso/[id]` | `src/app/Usuario/SasProceso/[id]/page.tsx` | Panel/proceso de usuario; SessionWizardData, SessionPaymentManager o getWizardToken | `src/app/Usuario/layout.tsx` |
| `/Usuario/ServiciosPorUsuario` | `src/app/Usuario/ServiciosPorUsuario/page.tsx` | Panel/proceso de usuario; SessionWizardData, SessionPaymentManager o getWizardToken | `src/app/Usuario/layout.tsx` |
| `/wizard-form` | `src/app/wizard-form/page.tsx` | Wrapper ImpugnacionWizard con Suspense | `src/app/wizard-form/layout.tsx` |

Los imports de overlays en Servicios/{DocumentosLegales,ConstitucionEmpresasPage,PropiedadIntelectual,Matriculacion,Impugnacion,Inmuebles,PermisoSalida,Marcas}/page.tsx acreditan su uso auxiliar. AsesoriaLegal usa un overlay equivalente con estado/pasos. popUps/banner exporta PopupInicial. Un import de page como componente no importa su layout: noindex solo afecta la URL auxiliar. Pago/resultado y resumen envuelven sus Inner operativos, inspeccionados estaticamente; no se ejecutaron. No se generan valores para [id], [tipo] o [token].

## Archivos exactos cambiados

Modificados (7):

- `src/lib/seo/config.ts`
- `docs/seo/SEO_MASTER_AUDIT.md`
- `docs/seo/ROUTE_INDEXABILITY_MATRIX.md`
- `docs/seo/FACTS_VERIFIED.md`
- `docs/seo/METADATA_MATRIX.md`
- `docs/seo/HUMAN_REVIEW_REQUIRED.md`
- `docs/seo/STRUCTURED_DATA_MATRIX.md`

Creados (23):

- `src/app/(protected)/dashboard/layout.tsx`
- `src/app/CargaDocumentosPorServicio/layout.tsx`
- `src/app/SasInvitacion/layout.tsx`
- `src/app/Servicios/Marcas/MarcasDashboard/layout.tsx`
- `src/app/Servicios/Marcas/RegistroMarca/layout.tsx`
- `src/app/Servicios/PermisoSalida/EditarPermisoDialog/layout.tsx`
- `src/app/Servicios/PermisoSalida/PermisoSalidaDiagnostico/layout.tsx`
- `src/app/Servicios/PermisoSalida/PermisoSalidaProceso/layout.tsx`
- `src/app/Servicios/PermisoSalida/PermisosSalidaDashboard/layout.tsx`
- `src/app/Usuario/layout.tsx`
- `src/app/admin/layout.tsx`
- `src/app/documentos/layout.tsx`
- `src/app/logInSocio/layout.tsx`
- `src/app/login/layout.tsx`
- `src/app/mantenimiento-documentos/layout.tsx`
- `src/app/pago/layout.tsx`
- `src/app/popUps/banner/layout.tsx`
- `src/app/register-form/layout.tsx`
- `src/app/resources/animaciones/layout.tsx`
- `src/app/restablecer/layout.tsx`
- `src/app/resumenPago/layout.tsx`
- `src/app/wizard-form/layout.tsx`
- `docs/seo/ROUND_9_INDEXABILIDAD.md`

Config agrega una politica tipada compartida. Cada layout importa esa politica y retorna children. Los documentos registran decisiones, evidencia y limites. ENTITY_STRATEGY.md se leyo y se conserva: no cambia ninguna entidad.

## Verificacion

- TypeScript: `node node_modules/typescript/bin/tsc --noEmit --incremental false` PASS.
- Evaluacion aislada de los 22 layouts y helper PASS: robots generico/Googlebot noindex/follow, canonical null y retorno del mismo objeto children.
- Cobertura PASS: 38 paginas de 63, todas previamente propuestas NOINDEX; seis propietarios y /deleteCuenta excluidos.
- Sitemap evaluado aisladamente: 18 URLs, ninguna de las 38 pantallas; robots permite rastreo sin disallow. Ambos archivos intactos.
- SHA-256 contra instantanea tomada antes de editar PASS: los 63 page.tsx y los otros 97 archivos fuente existentes distintos de config.ts permanecen identicos byte a byte (160 archivos). Solo config.ts cambia entre fuentes preexistentes; los 22 archivos fuente nuevos son layouts de metadata. Se confirmaron exactamente 7 modificados y 23 nuevos, listados arriba.

No se ejecuta build por posible carga de archivos de entorno y modulos operativos; no se leyeron .env ni archivos de credenciales. Feedback R8 reporta build/BODY/allowlist PASS de R8, no demuestra R9. Evaluacion aislada no demuestra HTML renderizado ni indexacion externa.

## REVIEW y riesgo restante

/deleteCuenta pasa a REVIEW sin edicion: DataDeletionInstructions publica pasos para solicitar eliminacion de datos Facebook; no equivale a operacion privada de borrado. Su utilidad publica/politica requiere decision H07/H08. H03/H07 permanecen: landingActivos, constitucion antigua, otros servicios, aliados y documentos legales/seguridad sin cambios, incluidos los ya presentes en sitemap. No se decide indexabilidad por estar en sitemap.

H06 pendiente: HTML inicial/hidratado, resolucion efectiva de canonical y robots, HTTP, cabeceras X-Robots-Tag y CDN/WAF. Noindex requiere que el buscador pueda leer la respuesta y no sustituye auth ni garantiza retirada inmediata. El schema y metadata social de landings pueden seguir heredandose en subrutas: no se alteran JSON-LD ni claims REVIEW. Canonical raiz y metadata de rutas no cubiertas siguen pendientes. Layouts de ramas admin/Usuario/login/resources se heredaran por futuras paginas: revisar su clasificacion al crearlas.

No se cambia copy, estilos, componentes existentes, APIs, auth, backend, base de datos, precios, pagos, diagnosticos, flujos, rutas, dependencias ni imagenes. Sin acciones en Search Console, Bing, GBP o IndexNow; proyecto real fuera del workspace sin tocar.
