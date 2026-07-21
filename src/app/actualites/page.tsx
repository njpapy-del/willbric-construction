import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { NewsGrid } from "@/components/sections/NewsGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Actualités",
  description:
    "Suivez les dernières actualités et chantiers de Willbric Construction au Cameroun, en Tunisie et en Allemagne.",
  path: "/actualites",
});

export default function ActualitesPage() {
  return (
    <>
      <PageHero
        kicker="Actualités"
        crumb="Actualités"
        title="Nos derniers chantiers et actualités"
        description="Développement de l'entreprise, livraisons de projets et actualités du groupe Willbric Construction."
      />
      <NewsGrid showHeading={false} />
      <ContactCTA />
    </>
  );
}
