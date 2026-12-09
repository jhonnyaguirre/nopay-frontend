// app/Servicios/page.tsx
import ServiciosPageClient from './ServiciosPageClient';
import { publicPageMetadata } from '../../lib/seo/config';

export const metadata = publicPageMetadata(
  '/Servicios',
  'Servicios legales digitales en Ecuador · NoPay',
  'Conoce los servicios legales digitales de NoPay en Ecuador: impugnación de multas, permiso de salida de menores, registro de marcas y constitución de SAS.',
);

export default function Page() {
  return <ServiciosPageClient />;
}
