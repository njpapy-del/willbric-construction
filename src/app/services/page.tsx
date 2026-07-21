import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos services",
  description:
    "Construction clé en main, villas, immeubles, bâtiments administratifs, écoles, hôpitaux, génie civil, promotion immobilière : découvrez tous les services de Willbric Construction.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Nos services"
        crumb="Services"
        title="Un savoir-faire complet au service de vos projets"
        description="De la villa familiale au bâtiment public, Willbric Construction couvre l'ensemble du spectre du BTP avec la même exigence de qualité."
      />
      <ServicesGrid showHeading={false} />
      <ProcessSteps />
      <ContactCTA />
    </>
  );
}
