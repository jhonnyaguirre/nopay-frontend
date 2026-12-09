import type { Metadata } from 'next';

export const SITE_URL = 'https://nopaylegal.com';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// Existing logo; dimensions verified from the local PNG header. No asset changes.
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/images/logo.png`,
  width: 373,
  height: 383,
  alt: 'NoPay LegalTech Ecuador',
};

export function publicPageMetadata(
  path: '/' | '/Servicios' | '/Servicios/Impugnacion' | '/Servicios/PermisoSalida' | '/Servicios/Marcas' | '/Servicios/ConstitucionSAS',
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, SITE_URL).href;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', locale: 'es_EC', siteName: 'NoPay',
      url, title, description,
      images: [{ ...SOCIAL_IMAGE }],
    },
    twitter: { card: 'summary', title, description, images: [{ ...SOCIAL_IMAGE }] },
    robots: { index: true, follow: true },
  };
}

// Private/utility pages: override both generic and inherited Googlebot directives.
export const privateUtilityMetadata: Metadata = {
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
  alternates: { canonical: null },
};
