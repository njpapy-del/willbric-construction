import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos réalisations",
  description:
    "Découvrez les réalisations de Willbric Construction : villas, écoles, immeubles, routes, hôpitaux et bâtiments publics au Cameroun, en Tunisie et en Allemagne.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        kicker="Nos réalisations"
        crumb="Réalisations"
        title="Des projets qui incarnent notre exigence"
        description="Explorez nos chantiers livrés au Cameroun, en Tunisie et en Allemagne, par catégorie de projet."
      />
      <section className="bg-white py-24 lg:py-32">
        <div className="container-wb">
          <Gallery />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
