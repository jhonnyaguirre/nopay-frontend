import { valorImpugnacionGl, valorRegistroMarcaPhase1, valorPermisoSalida } from 'config/apiConfig';

export const services = [
  { numeral: "01", title: "Impugnación de multas de tránsito", label: "Tránsito", description: "Impugna una citación o multa de tránsito en Ecuador. Revisa el alcance del servicio e inicia un proceso digital guiado para tu caso.", href: "/Servicios/Impugnacion", price: valorImpugnacionGl, priceCaption: undefined },
  { numeral: "02", title: "Registro de marcas en Ecuador", label: "Negocios", description: "Protege la identidad de tu negocio. Conoce el proceso de registro de marca y comienza con la etapa inicial de búsqueda de antecedentes.", href: "/Servicios/Marcas", price: valorRegistroMarcaPhase1, priceCaption: "Etapa inicial: búsqueda de antecedentes." },
  { numeral: "03", title: "Permiso de salida del país para menores", label: "Familia", description: "Conoce cómo gestionar la autorización de viaje de un menor desde Ecuador y organiza la información necesaria para iniciar el trámite.", href: "/Servicios/PermisoSalida", price: valorPermisoSalida, priceCaption: undefined },
  { numeral: "04", title: "Constitución de SAS en Ecuador", label: "Empresas", description: "Crea tu empresa mediante una sociedad por acciones simplificada (SAS). Inicia un diagnóstico guiado para identificar la ruta aplicable a tu negocio.", href: "/Servicios/ConstitucionSAS", price: undefined, priceCaption: undefined },
];

export const faqs = [
  {
    q: '¿Cuánto cuesta cada servicio?',
    a: 'Cada servicio muestra su valor vigente de referencia. En la constitución de SAS se muestra el precio base cuando está disponible y el valor final depende del diagnóstico. Los costos adicionales, cuando apliquen, se detallan dentro de cada proceso.',
  },
  {
    q: '¿Necesito un abogado para usar NoPay?',
    a: 'Depende del servicio. Cada proceso indica en qué momentos puede requerirse intervención profesional.',
  },
  {
    q: '¿Y si no sé cuál servicio elegir?',
    a: 'Empieza por el que más se parezca a tu caso: cada servicio explica su alcance antes de continuar. También puedes escribirle al asistente de NoPay.',
  },
  {
    q: '¿El proceso es digital?',
    a: 'Los servicios se gestionan desde un entorno digital. Si algún paso requiere algo adicional, el proceso lo indica de forma clara.',
  },
  {
    q: '¿Puedo usar NoPay desde cualquier ciudad de Ecuador?',
    a: 'Puedes iniciar los servicios digitales desde cualquier ciudad de Ecuador. Cada trámite indica si requiere actuaciones presenciales o intervención profesional.',
  },
  {
    q: '¿Qué servicios legales puedo iniciar en NoPay?',
    a: 'Puedes iniciar la impugnación de multas de tránsito, el registro de marcas, el permiso de salida del país para menores y la constitución de una sociedad por acciones simplificada (SAS).',
  },
];
