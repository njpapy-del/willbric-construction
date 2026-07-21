import type { Metadata } from "next";

export const SITE_URL = "https://www.willbricconstruction.com";
export const SITE_NAME = "Willbric Construction";
export const DEFAULT_DESCRIPTION =
  "Willbric Construction — entreprise internationale de BTP présente au Cameroun, en Tunisie et en Allemagne. Construction clé en main, génie civil, bâtiments publics, promotion immobilière et accompagnement de la diaspora.";

type BuildMetadataArgs = {
  title: string;
  description?: string;
  path?: string;
};

/**
 * Open Graph / Twitter images are provided by the root `opengraph-image.tsx`
 * file convention (generated on the fly with next/og) and inherited by every
 * route automatically, so no `images` array needs to be set here.
 */
export function buildMetadata({ title, description = DEFAULT_DESCRIPTION, path = "/" }: BuildMetadataArgs): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: SITE_NAME,
    alternateName: "Willbric",
    url: SITE_URL,
    // TODO: remplacer par le vrai logo une fois disponible (voir /public/images/logo/).
    logo: `${SITE_URL}/opengraph-image`,
    description: DEFAULT_DESCRIPTION,
    foundingDate: "2015",
    founder: {
      "@type": "Person",
      name: "Moudze Fodouop Wylliam Bricard",
      jobTitle: "Fondateur & Directeur de Projets",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Douala",
      addressCountry: "CM",
    },
    areaServed: ["Cameroun", "Tunisie", "Allemagne"],
    sameAs: [
      "https://www.facebook.com/willbricconstruction",
      "https://www.linkedin.com/company/willbric-construction",
      "https://www.instagram.com/willbricconstruction",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+237-655-758-030",
      email: "contact@willbricconstruction.com",
      areaServed: ["CM", "TN", "DE"],
      availableLanguage: ["French", "English"],
    },
  };
}
