import type { Metadata } from "next";
import { Building2, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FounderSection } from "@/components/sections/FounderSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "Découvrez l'histoire de Willbric Construction, entreprise internationale de BTP fondée par Moudze William Fodouop, présente au Cameroun, en Tunisie et en Allemagne.",
  path: "/a-propos",
});

const TIMELINE = [
  { year: "2015", title: "Fondation de Willbric Construction", text: "Création de l'entreprise à Douala par Moudze William Fodouop." },
  { year: "2018", title: "Premiers grands chantiers", text: "Réalisation des premiers projets d'envergure : villas, écoles et immeubles." },
  { year: "2021", title: "Expansion en Tunisie", text: "Ouverture des activités en Tunisie avec les premiers programmes résidentiels." },
  { year: "2024", title: "Implantation en Allemagne", text: "Développement de programmes dédiés à la diaspora installée en Europe." },
  { year: "2026", title: "Plus de 250 projets livrés", text: "Willbric Construction s'affirme comme un acteur de référence du BTP international." },
];

const VALUES = [
  { title: "Confiance", text: "Chaque engagement pris est un engagement tenu." },
  { title: "Transparence", text: "Budgets clairs, contrats précis, reporting régulier." },
  { title: "Qualité", text: "Des standards internationaux appliqués sur chaque chantier." },
  { title: "Respect des délais", text: "Un planning rigoureux, du premier coup de pioche à la livraison." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="À propos de nous"
        crumb="À propos"
        title="Une entreprise internationale de BTP, ancrée dans l'excellence"
        description="Depuis Douala, Willbric Construction bâtit des projets d'exception au Cameroun, en Tunisie et en Allemagne, portée par une vision claire : construire l'excellence, bâtir l'avenir."
      />

      <FounderSection variant="full" />

      <section className="bg-white py-24 lg:py-32">
        <div className="container-wb">
          <SectionHeading align="center" kicker="Nos valeurs" title="Ce qui guide chacun de nos chantiers" />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-navy-900/8 bg-mist-50 p-8">
                  <h3 className="mb-3 text-lg font-semibold text-navy-950">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-700/75">{value.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-mist-50 py-24 lg:py-32">
        <div className="container-wb">
          <SectionHeading align="center" kicker="Notre histoire" title="Une décennie de croissance et d'ambition" />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="absolute bottom-0 left-[15px] top-0 w-px bg-navy-900/15" />
            <div className="flex flex-col gap-10">
              {TIMELINE.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.06} className="relative flex gap-6 pl-0">
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 bg-white text-xs font-bold text-navy-950">
                    •
                  </span>
                  <div className="-mt-1">
                    <p className="text-sm font-semibold uppercase tracking-wide text-gold-600">{item.year}</p>
                    <h3 className="mt-1 text-lg font-semibold text-navy-950">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-700/75">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-20 text-white">
        <div className="container-wb grid grid-cols-2 gap-8 lg:grid-cols-4">
          {[
            { value: 250, suffix: "+", label: "Projets réalisés" },
            { value: 150, suffix: "+", label: "Employés" },
            { value: 11, suffix: "", label: "Années d'expérience" },
            { value: 3, suffix: "", label: "Pays" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} className="text-4xl font-bold text-gold-400" />
              <span className="text-xs uppercase tracking-[0.18em] text-white/60">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="container-wb">
          <SectionHeading align="center" kicker="Présence internationale" title="Un groupe présent sur trois continents" />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { country: "Cameroun", city: "Douala (siège social)" },
              { country: "Tunisie", city: "Tunis" },
              { country: "Allemagne", city: "Berlin" },
            ].map((location) => (
              <StaggerItem key={location.country}>
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-navy-900/8 bg-mist-50 p-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-950 text-gold-400">
                    <Building2 size={24} />
                  </span>
                  <h3 className="text-lg font-semibold text-navy-950">{location.country}</h3>
                  <p className="flex items-center gap-1.5 text-sm text-navy-600">
                    <MapPin size={14} className="text-gold-600" /> {location.city}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <WhyUs />
      <ContactCTA />
    </>
  );
}
