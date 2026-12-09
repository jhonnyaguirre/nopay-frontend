// app/Servicios/page.tsx
import type { Metadata } from 'next';
import { publicPageMetadata } from '../../lib/seo/config';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = publicPageMetadata(
  '/',
  'NoPay LegalTech Ecuador',
  'NoPay es una plataforma LegalTech en Ecuador con servicios legales digitales de impugnación de multas, permisos de salida de menores, marcas y SAS.',
);

export default function HomePage() {
  return <HomePageClient />;
}