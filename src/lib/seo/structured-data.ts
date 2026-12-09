import { ORGANIZATION_ID, SITE_URL } from './config';

type ServicePath = '/Servicios/Impugnacion' | '/Servicios/PermisoSalida' | '/Servicios/Marcas' | '/Servicios/ConstitucionSAS';

// Only the four public landing identities; never include user or transaction data.
export function serviceStructuredData(path: ServicePath, name: string, breadcrumbName: string) {
  const url = SITE_URL + path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', '@id': url + '#service',
        name, serviceType: name, url,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: { '@type': 'Country', name: 'Ecuador' },
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL + '/' },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: SITE_URL + '/Servicios' },
          { '@type': 'ListItem', position: 3, name: breadcrumbName, item: url },
        ],
      },
    ],
  };
}
