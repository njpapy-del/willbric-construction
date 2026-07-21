import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Gallery } from "@/components/sections/Gallery";

export function PortfolioTeaser() {
  return (
    <section className="bg-mist-50 py-24 lg:py-32">
      <div className="container-wb">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Nos réalisations"
            title="Des projets qui parlent d'eux-mêmes"
            description="Villas, écoles, immeubles, routes, hôpitaux et bâtiments publics : découvrez un aperçu de nos chantiers menés au Cameroun, en Tunisie et en Allemagne."
          />
          <Button href="/realisations" variant="ghost" className="bg-navy-950 text-white hover:bg-navy-800 shrink-0">
            Voir tous les projets
          </Button>
        </div>
        <Gallery limit={6} showFilters={false} />
      </div>
    </section>
  );
}
