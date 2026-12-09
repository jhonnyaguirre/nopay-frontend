// src/app/sitemap.ts
import type { MetadataRoute } from 'next';

import { SITE_URL } from '../lib/seo/config';

export default function sitemap(): MetadataRoute.Sitemap {
  // No verified editorial dates. Existing REVIEW entries are preserved.

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/guia-legal-ecuador`,
      changeFrequency: 'daily',
      priority: 1,
    },

    // Servicios generales
    {
      url: `${SITE_URL}/Servicios`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },

    // Servicios transaccionales principales
    {
      url: `${SITE_URL}/Servicios/Impugnacion`,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/Servicios/PermisoSalida`,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/Servicios/Marcas`,
      changeFrequency: 'weekly',
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/Servicios/ConstitucionEmpresasPage`,
      changeFrequency: 'weekly',
      priority: 0.98,
    },

    {
      url: `${SITE_URL}/Servicios/ConstitucionSAS`,
    },

    // Existing REVIEW routes; inclusion is not indexability approval.
    {
      url: `${SITE_URL}/Servicios/DocumentosLegales`,
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${SITE_URL}/Servicios/Matriculacion`,
      changeFrequency: 'weekly',
      priority: 0.82,
    },
    {
      url: `${SITE_URL}/Servicios/PropiedadIntelectual`,
      changeFrequency: 'weekly',
      priority: 0.82,
    },
    {
      url: `${SITE_URL}/Servicios/TramitesMigratorios`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/Servicios/Inmuebles`,
      changeFrequency: 'monthly',
      priority: 0.72,
    },

    // Contacto y confianza
    {
      url: `${SITE_URL}/contacto`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/SeguridadDatos`,
      changeFrequency: 'monthly',
      priority: 0.68,
    },

    // Legales
    {
      url: `${SITE_URL}/terminos-condiciones`,
      changeFrequency: 'yearly',
      priority: 0.45,
    },
    {
      url: `${SITE_URL}/politicas-privacidad`,
      changeFrequency: 'yearly',
      priority: 0.45,
    },
    {
      url: `${SITE_URL}/politicas-envio-entrega`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}