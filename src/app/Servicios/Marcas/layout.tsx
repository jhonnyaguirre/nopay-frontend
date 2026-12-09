import type { Metadata } from 'next';
import { publicPageMetadata } from '../../../lib/seo/config';

import { serviceStructuredData } from '../../../lib/seo/structured-data';

const PAGE_PATH = '/Servicios/Marcas';


export const metadata: Metadata = publicPageMetadata(
  PAGE_PATH,
  'Registro de marcas en Ecuador · NoPay',
  'Conoce el servicio de NoPay para el registro de marcas en Ecuador y la información disponible para iniciar tu solicitud.',
);

const structuredData = serviceStructuredData(PAGE_PATH, 'Registro de marcas', 'Registro de marcas');

export default function MarcasLayout({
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
