import {
  linkedInUrl,
  siteDescription,
  siteName,
  siteUrl,
  xUrl,
} from "@/lib/site";

export function JsonLd() {
  const sameAs = [
    "https://chariow.com",
    ...(linkedInUrl ? [linkedInUrl] : []),
    ...(xUrl ? [xUrl] : []),
  ];

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/logo.svg`,
    sameAs,
  };

  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${siteName} for WordPress`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "WordPress",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      description:
        "Téléchargement gratuit. Un hébergement WordPress est requis pour utiliser le plugin.",
    },
    description: siteDescription,
    url: siteUrl,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    inLanguage: "fr-FR",
  };

  const graphs = [organization, software, website];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graphs,
        }),
      }}
    />
  );
}
