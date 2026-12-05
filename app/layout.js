import "./globals.css";
import ClientShell from "./ClientShell";
import { SITIO, metadataDe } from "./seo";

// Sin canonical ni og:url: este metadata lo heredan las rutas que no definen el suyo.
const { alternates, openGraph: { url, ...openGraph }, ...base } = metadataDe({
  title: "Culto Racional | El Tabernáculo de David Reedificado",
  description: "Recorrido progresivo por puertas, atrios, lugar santo y lugar santísimo — acción de gracias, alabanza, bendición y adoración.",
  imagen: "portada",
});

export const metadata = {
  metadataBase: new URL(SITIO),
  ...base,
  openGraph,
};

const autor = {
  "@type": "Person",
  "@id": `${SITIO}/#autor`,
  name: "Josué Borges Diaz",
  email: "ESBDGGFe@web.store-esbdgg.com",
  worksFor: {
    "@type": "Organization",
    name: "ESBDGG Ecosistema",
    url: "https://store-esbdgg.com/pages/esbdgg-ecosistema",
  },
};

const organizacion = {
  "@type": "Organization",
  "@id": `${SITIO}/#organizacion`,
  name: "Culto Racional",
  url: `${SITIO}/`,
  logo: `${SITIO}/og/portada.jpg`,
  email: "ESBDGGFe@web.store-esbdgg.com",
  description: "Aplicación web gratuita de enseñanza bíblica sobre el culto racional de Romanos 12:1.",
  founder: { "@id": `${SITIO}/#autor` },
  parentOrganization: autor.worksFor,
  sameAs: [
    "https://www.youtube.com/channel/UC_dKjn-moXnteX4C4KbwOxA",
    "https://www.youtube.com/channel/UCnkpqsXRu84GUU1TAbX-K-A",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "atención al usuario",
    email: "ESBDGGFe@web.store-esbdgg.com",
    url: `${SITIO}/contacto/`,
    availableLanguage: "es",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITIO}/#sitio`,
      url: `${SITIO}/`,
      name: "Culto Racional",
      inLanguage: "es",
      description: metadata.description,
      author: { "@id": `${SITIO}/#autor` },
      publisher: { "@id": `${SITIO}/#organizacion` },
    },
    {
      "@type": "WebApplication",
      name: "Culto Racional",
      url: `${SITIO}/`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "es",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      about: "Romanos 12:1 — acción de gracias, alabanza, bendición y adoración",
      author: { "@id": `${SITIO}/#autor` },
    },
    organizacion,
    autor,
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}