# ENTITY STRATEGY — NoPay → LegalTech → Ecuador

Fecha: 2026-10-29. Ronda 2: estrategia documental, no implementada. Evidencia local e instrucciones del usuario; sin verificación empresarial externa.

## Identidad y modelo

NoPay es la marca observada, LegalTech la categoría de posicionamiento y Ecuador el contexto territorial autorizado. No son tres organizaciones ni implican afiliación estatal. «NoPay LegalTech Ecuador» no afirma liderazgo, razón social, certificación o garantía.

| Elemento | Propuesta | Evidencia / límite |
| --- | --- | --- |
| Marca | Organization; `name: NoPay`; `url: https://nopaylegal.com`; `@id: https://nopaylegal.com/#organization` | F01/F11. ID técnico propuesto, no registro mercantil. |
| Sitio | WebSite; `name: NoPay`; `url: https://nopaylegal.com/`; `@id: https://nopaylegal.com/#website`; publisher referencia Organization | F02/F11; sitio distinto de su editor, sin SearchAction. |
| Categoría | LegalTech / plataforma de servicios legales digitales | F03 y metadata de inicio; no inventar tipo schema LegalTech. Sin «mejor», «#1», «líder». |
| Territorio | Ecuador en contexto temático y areaServed de los cuatro Service cuando corresponda a oferta visible | F03; no acredita sedes, cobertura sin límites o afiliación pública. |
| Servicios | Cuatro Service distintos, provider referencia `#organization` | Una entidad por landing propietaria; catálogo no reemplaza propietarios. IDs en STRUCTURED_DATA_MATRIX. |
| Guía | Recurso informativo de apoyo | H05; no inferir autor abogado, revisión profesional o fechas. |

La propuesta usa Organization y Service. No se propone LocalBusiness/LegalService para acreditar sede o bufete sin evidencia. El LegalService existente no se modifica en esta ronda.

## Campos pendientes

| Campo / relación | Estado | Evidencia humana necesaria |
| --- | --- | --- |
| legalName, RUC, founder/CEO, Person | H01 REVIEW | Identidad jurídica, cargo y autorización. No inferir de marca/código. |
| Softcorp, parentOrganization, sameAs corporativo | H01 REVIEW | Relación y dominio oficial acreditados; proveedor tecnológico no prueba matriz ni identidad equivalente. |
| Perfiles sociales sameAs | H02 REVIEW | Titularidad y URL oficial; resolver discrepancias head/footer. |
| Teléfono, WhatsApp, email, ContactPoint, dirección, Cuenca | H02 REVIEW | Vigencia, titularidad y naturaleza de domicilio/localidad. F12 acredita publicación, no validez; no completar PostalAddress. |
| Logo | F15, pendiente validación H06 | Representación de marca, dimensiones y HTTP; no cambiar imagen ni inventar tamaños. |
| Precios, disponibilidad, plazos, éxito | H04-H05 REVIEW | Respaldo comercial/jurídico; no consultar ni alterar lógica transaccional. |
| Credenciales, expertos, IA, automatización, 24/7 | H01/H05 REVIEW | Respaldo y correspondencia visible; no elevar claims existentes a hechos. |

REVIEW significa documentar y no modificar. También impide copiar datos no aprobados a nuevos metadatos; omitirlos de la propuesta no autoriza borrarlos del código actual.

## Consistencia y aceptación

Inicio posee marca/categoría; Servicios posee catálogo; cada landing posee su intención de trámite según KEYWORD_INTENT_MAP. Todas referencian el mismo proveedor, con URL y canonical propios. Guía y contacto aportan información/navegación sin acreditar profesión o sede. OG/Twitter/JSON-LD deben compartir nombre y dominio, sin entidades contradictorias o perfiles inferidos.

No cambiar H1, copy, enlaces, componentes o navegación para imponer esta estrategia. No crear perfiles, GBP, directorios, texto oculto, tags IA o llms.txt. OAI-SearchBot se evalúa con indexabilidad normal H06 y se distingue de GPTBot; el robots local F10 no prueba acceso en producción.

Una implementación futura debe: registrar aprobaciones de datos REVIEW; consolidar Organization/WebSite con IDs estables; referenciarlos desde Service; comprobar grafo y HTML inicial sin duplicados contradictorios y sin exceder contenido visible. Esta ronda no acredita reconocimiento de entidad, Knowledge Panel, ranking, citación por ChatGPT o resultados enriquecidos.

## Evidencia y cierre

Archivo creado: `docs/seo/ENTITY_STRATEGY.md`. Razón: definir marca, categoría y país sin claims no acreditados. Evidencia: F01-F03/F10-F16 de [FACTS_VERIFIED.md](FACTS_VERIFIED.md), auditoría y fuentes allí citadas. REVIEW: H01-H02 identidad/contactos, H04-H05 oferta/contenido, H06 despliegue; H03/H07/H08 conservan límites de rutas. Riesgo restante: identidad jurídica/perfiles sin validar y duplicación actual de entidades. Sin acciones en Search Console, Bing, GBP o IndexNow.


## Estado R4 (2026-10-29)

IDs tecnicos compartidos implementados en schema servidor existente: Organization en layout y heads, WebSite y publisher en layout/head de inicio, provider de hub. Se normalizan las URL principales de estas entidades a SITE_URL; WebSite usa raiz con barra. No se implementa un grafo minimo limpio: propiedades REVIEW existentes, logos antiguos, entidades de cliente y SearchAction quedan intactos. Agregar un ID no acredita los campos empresariales existentes. H01/H02/H05/H06 siguen pendientes; no se expande informacion empresarial.


## Estado R5 (2026-10-29)

Service servidor de Impugnacion referencia ORGANIZATION_ID compartido; no redefine Organization ni WebSite, que ya existen en layout raiz. Solo tipo de servicio, URL y contexto Ecuador; sin agencias, contactos, afiliaciones ni resultados. LegalService cliente antiguo sigue intacto REVIEW; no se declara consolidacion completa.


## Estado R6 (2026-10-29)

PermisoSalida agrega Service minimo que referencia #organization compartido sin redefinir Organization/WebSite. Nombre/tipo: Permiso de salida del pais para menores de edad; contexto Ecuador sin promesas de emision o aceptacion. LegalService/Offer/FAQ cliente permanecen REVIEW; no se acredita identidad, afiliacion, credenciales ni consolidacion global.


## Estado R7 (2026-10-29)

Marcas agrega Service minimo Registro de marcas, provider #organization y contexto Ecuador. No redefine Organization/WebSite existentes en raiz. SENADI no aparece como proveedor, afiliacion, socio, certificador ni entidad del nuevo grafo; las menciones heredadas quedan intactas y solo contextualizan la autoridad del tramite, sin acreditar relacion con NoPay. Sin nuevas credenciales, garantias, ofertas o contactos.


## Estado R8 (2026-10-29)

SAS agrega Service minimo de constitucion de SAS, provider #organization compartido y contexto Ecuador. No redefine Organization/WebSite existentes en raiz, ni agrega contactos, afiliaciones, credenciales, garantias o resultados. Diagnostico y prestaciones especificas heredadas no se trasladan al nuevo grafo.


## Estado R10 (2026-10-29) ? vigente

R10 completa IDs Organization/WebSite y publisher en layout raiz (ausentes en la fuente recibida, pese al registro R4), normaliza URL WebSite y retira ambos SearchAction de servidor. Los cuatro Service referencian #organization mediante generador tipado compartido. No agrega hechos empresariales. Definiciones Organization y campos REVIEW antiguos siguen presentes; consolidacion parcial, sin certificar identidad, perfiles o contactos.

Cierre, archivos exactos, evidencia y riesgos: [ROUND_10_STRUCTURED_DATA.md](ROUND_10_STRUCTURED_DATA.md). Los estados anteriores se conservan como registro historico.


## Estado R12 (2026-10-29) - vigente

Organization/WebSite y cuatro Service/BreadcrumbList mantienen IDs y relaciones R10 sin cambios. La imagen social comparte URL canonica del logo usado por la entidad; solo se verifica dimension local, no titularidad ni entrega HTTP. Identidad, contactos, sameAs, Cuenca y grafos duplicados H01/H02/H05 siguen REVIEW intactos; no se declara entidad global reconciliada.

Cierre, archivos exactos y limites: [ROUND_12_GLOBAL_CONSISTENCY.md](ROUND_12_GLOBAL_CONSISTENCY.md).


## Estado R13 (2026-10-29) - vigente

R13 conserva todos los datos de entidad. Los cuatro Service referencian #organization y coinciden con canonical/breadcrumb propietario en evaluacion aislada. Persisten definiciones Organization repetidas, logos www, perfiles/contactos e identidad REVIEW; IDs compartidos no acreditan consolidacion ni verdad empresarial. Sin cambios de JSON-LD.

Cierre, archivos exactos y evidencia: [ROUND_13_ADVERSARIAL_AUDIT.md](ROUND_13_ADVERSARIAL_AUDIT.md). Los estados anteriores son historicos.
