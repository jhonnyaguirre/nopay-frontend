import { SITE_URL, ORGANIZATION_ID } from '../../lib/seo/config';

// app/Servicios/head.tsx
export default function ServiciosHead() {
  return (
    <>
      {/* Page metadata lives in page.tsx; REVIEW schema preserved. */}
      {/* ─────────────────────  JSON-LD (Organization + Service + Breadcrumb + FAQ)  ───────────────────── */}
      <script
        type="application/ld+json"
        // Organization
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": ORGANIZATION_ID,
            name: "NoPay",
            url: SITE_URL,
            logo: "https://www.nopaylegal.com/_next/image?url=%2Fimages%2Flogo.png&w=96&q=75",
            sameAs: [
              "https://www.facebook.com/nopaylegal",
              "https://www.instagram.com/nopaylegal",
              "https://www.linkedin.com/company/nopaylegal"
            ]
          })
        }}
      />
      <script
        type="application/ld+json"
        // Service
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Servicios Legales Digitales",
            provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "NoPay", url: SITE_URL },
            areaServed: "Ecuador",
            description:
              "Servicios legales digitales para impugnación de multas, permisos de salida de menores, registro de marcas y constitución de SAS.",
            serviceType: [
              "Impugnación de multas",
              "Permiso de salida de menores",
              "Registro de marcas",
              "Constitución de SAS"
            ]
          })
        }}
      />
      <script
        type="application/ld+json"
        // BreadcrumbList
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "@id": `${SITE_URL}/Servicios#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Servicios", item: `${SITE_URL}/Servicios` }
            ]
          })
        }}
      />
      <script
        type="application/ld+json"
        // FAQPage
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "¿Cómo impugno una multa de tránsito?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Solo sube tu citación, completa el formulario y nuestro sistema generará la apelación legal automáticamente."
                }
              },
              {
                "@type": "Question",
                name: "¿Cómo se determina el precio de una constitución de SAS?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "NoPay realiza un diagnóstico inicial para identificar la ruta aplicable y consulta el precio vigente correspondiente antes del pago."
                }
              }
            ]
          })
        }}
      />
    </>
  );
}
