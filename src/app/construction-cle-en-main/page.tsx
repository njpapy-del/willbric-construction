import type { Metadata } from "next";
import { FileCheck2, Home as HomeIcon, Ruler, Video } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { DiasporaSection } from "@/components/sections/DiasporaSection";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Construction clé en main",
  description:
    "Étude, conception, permis de construire, travaux, suivi vidéo et livraison : découvrez notre offre de construction clé en main au Cameroun.",
  path: "/construction-cle-en-main",
});

const INCLUDED = [
  { icon: Ruler, title: "Étude & conception", text: "Étude de faisabilité, plans architecturaux et calculs de structure réalisés par notre bureau d'études." },
  { icon: FileCheck2, title: "Permis de construire", text: "Nous gérons l'ensemble des démarches administratives pour l'obtention de votre permis." },
  { icon: HomeIcon, title: "Construction", text: "Exécution des travaux par nos équipes qualifiées, avec un contrôle qualité constant." },
  { icon: Video, title: "Suivi vidéo & livraison", text: "Rapports hebdomadaires en photos et vidéos, jusqu'à la remise des clés." },
];

export default function CleEnMainPage() {
  return (
    <>
      <PageHero
        kicker="Notre offre phare"
        crumb="Construction clé en main"
        title="Un seul contrat, un seul interlocuteur, une tranquillité totale"
        description="De la première esquisse à la remise des clés, Willbric Construction prend en charge l'intégralité de votre projet de construction."
      />

      <section className="bg-white py-24 lg:py-32">
        <div className="container-wb">
          <SectionHeading
            kicker="Ce qui est inclus"
            title="Un accompagnement complet, sans mauvaise surprise"
            description="Chaque étape de votre projet est pilotée par notre équipe, avec un reporting transparent tout au long du chantier."
          />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-navy-900/8 bg-mist-50 p-8">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400">
                    <item.icon size={22} strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-navy-950">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-700/75">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <ProcessSteps />
      <DiasporaSection variant="full" />
      <ContactCTA />
    </>
  );
}
