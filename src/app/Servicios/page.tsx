// app/Servicios/page.tsx
import ServiciosPageClient from './ServiciosPageClient';
import { services, faqs } from './serviciosContent';
import { publicPageMetadata } from '../../lib/seo/config';
import {
  API_BASE_URL,
} from 'config/apiConfig';

/* Debe coincidir con el dominio final (con o sin www) */
const SITE = 'https://nopaylegal.com';
const URL_PAGINA = `${SITE}/Servicios`;
const TITLE = 'Servicios legales online en Ecuador | NoPay';
const DESCRIPTION =
  'Impugna multas de tránsito, registra tu marca, gestiona permisos de salida de menores y constituye tu SAS en Ecuador. Consulta precios e inicia tu trámite online.';
const LOGO = `${SITE}/images/logo.png`;

export const metadata = publicPageMetadata('/Servicios', TITLE, DESCRIPTION);

async function precioSas(): Promise<number | undefined> {
  try {
    const res = await fetch(`${API_BASE_URL}/servicios/sas/precio-minimo`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return undefined;
    const valor = Number((await res.json())?.valor);
    return Number.isFinite(valor) && valor > 0 ? valor : undefined;
  } catch {
    return undefined;
  }
}

function buildJsonLd(sas?: number) {
  const orgId = `${SITE}/#organization`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'NoPay',
        alternateName: 'NoPay LegalTech Ecuador',
        url: SITE,
        logo: LOGO,
        email: 'info@nopaylegal.com',
        telephone: '+593979937186',
        address: { '@type': 'PostalAddress', addressLocality: 'Cuenca', addressRegion: 'Azuay', addressCountry: 'EC' },
        areaServed: { '@type': 'Country', name: 'Ecuador' },
        sameAs: [
          'https://www.linkedin.com/company/nopay-legaltech-ecuador/',
          'https://www.facebook.com/profile.php?id=61590484204919',
        ],
      },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'NoPay', inLanguage: 'es-EC', publisher: { '@id': orgId } },
      {
        '@type': 'CollectionPage',
        '@id': `${URL_PAGINA}#webpage`,
        url: URL_PAGINA,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'es-EC',
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': orgId },
        breadcrumb: { '@id': `${URL_PAGINA}#breadcrumb` },
        mainEntity: { '@id': `${URL_PAGINA}#servicios-lista` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL_PAGINA}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: URL_PAGINA },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${URL_PAGINA}#servicios-lista`,
        numberOfItems: services.length,
        itemListElement: services.map((s, i) => {
          const url = `${SITE}${s.href}`;
          const price = Number(s.href === '/Servicios/ConstitucionSAS' ? sas : s.price);
          return {
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: s.title,
              serviceType: s.title,
              description: s.description,
              url,
              provider: { '@id': orgId },
              areaServed: { '@type': 'Country', name: 'Ecuador' },
              ...(Number.isFinite(price) && price > 0 && {
                offers: {
                  '@type': 'Offer',
                  url,
                  description: s.href === '/Servicios/Marcas' ? 'Precio de la etapa inicial de búsqueda de antecedentes.' : 'Precio de referencia desde; consulta el alcance del servicio.',
                  priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'USD' },
                },
              }),
            },
          };
        }),
      },
      {
        '@type': 'FAQPage',
        '@id': `${URL_PAGINA}#faq`,
        mainEntity: faqs.map(({ q: name, a: text }) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  };
}

export default async function Page() {
  const sas = await precioSas();
  const jsonLd = buildJsonLd(sas);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ServiciosPageClient sasMinPrice={sas} />
    </>
  );
}
