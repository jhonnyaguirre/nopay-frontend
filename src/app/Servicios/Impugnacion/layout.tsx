import type { Metadata } from 'next';
import { publicPageMetadata } from '../../../lib/seo/config';

import { serviceStructuredData } from '../../../lib/seo/structured-data';

const PAGE_PATH = '/Servicios/Impugnacion';


export const metadata: Metadata = publicPageMetadata(
  PAGE_PATH,
  'Impugnar multas en Ecuador · NoPay',
  'Conoce el servicio de NoPay para la impugnación de multas de tránsito en Ecuador y la información disponible para iniciar tu solicitud.',
);

const structuredData = serviceStructuredData(PAGE_PATH, 'Impugnación de multas de tránsito', 'Impugnación de multas');

export default function ImpugnacionLayout({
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
