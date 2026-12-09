import type { Metadata } from 'next';
import { publicPageMetadata } from '../../../lib/seo/config';

import { serviceStructuredData } from '../../../lib/seo/structured-data';

const PAGE_PATH = '/Servicios/PermisoSalida';


export const metadata: Metadata = publicPageMetadata(
  PAGE_PATH,
  'Permiso de salida de menores en Ecuador · NoPay',
  'Conoce el servicio de NoPay relacionado con el permiso de salida del país para menores de edad en Ecuador y la información para iniciar tu solicitud.',
);

const structuredData = serviceStructuredData(PAGE_PATH, 'Permiso de salida del país para menores de edad', 'Permiso de salida de menores');

export default function PermisoSalidaLayout({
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
