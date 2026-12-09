import type { Metadata } from 'next';
import { publicPageMetadata } from '../../../lib/seo/config';

import { serviceStructuredData } from '../../../lib/seo/structured-data';

const PAGE_PATH = '/Servicios/ConstitucionSAS';


export const metadata: Metadata = publicPageMetadata(
  PAGE_PATH,
  'Constituir una SAS en Ecuador · NoPay',
  'Conoce el servicio de NoPay para la constitución de SAS en Ecuador y la información disponible para iniciar tu solicitud.',
);

const structuredData = serviceStructuredData(PAGE_PATH, 'Constitución de SAS', 'Constitución de SAS');

export default function ConstitucionSASLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      {children}
    </>
  );
}
