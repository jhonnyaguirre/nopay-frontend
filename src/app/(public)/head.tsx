import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID } from '../../lib/seo/config';

// src/app/head.tsx  – ES SOLO SERVER COMPONENT  (sin "use client")
export default function RootHead() {
  return (
    <>
      {/* Page metadata is owned by the server Metadata API in page.tsx. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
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
              ],
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+593-99-000-0000",
                  contactType: "customer support",
                  areaServed: "EC",
                  availableLanguage: ["Spanish"]
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              publisher: { "@id": ORGANIZATION_ID },
              name: "NoPay",
              url: `${SITE_URL}/`,
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "¿Qué trámites puedo hacer con NoPay?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Impugnación de multas, matriculación vehicular, trámites migratorios y otros procesos legales en Ecuador."
                  }
                },
                {
                  "@type": "Question",
                  name: "¿Cómo funciona la impugnación de multas?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Subes tu citación, nuestro sistema genera la apelación y la presenta ante la autoridad competente."
                  }
                }
              ]
            }
          ])
        }}
      />
    </>
  );
}
