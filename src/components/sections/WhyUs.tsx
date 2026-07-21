import {
  Award,
  Clock,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Users,
  Video,
  Globe2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const REASONS = [
  { icon: Clock, title: "Respect des délais", description: "Un planning maîtrisé et communiqué à chaque étape du chantier." },
  { icon: Award, title: "Qualité internationale", description: "Des standards de construction alignés sur les meilleures pratiques mondiales." },
  { icon: Users, title: "Équipe expérimentée", description: "Ingénieurs, architectes et chefs de chantier aguerris à tous types de projets." },
  { icon: Video, title: "Suivi vidéo des travaux", description: "Photos et vidéos hebdomadaires, où que vous soyez dans le monde." },
  { icon: ShieldCheck, title: "Garantie", description: "Des garanties contractuelles claires sur la qualité et les délais." },
  { icon: Eye, title: "Transparence", description: "Budget détaillé, contrats clairs, aucune surprise en cours de chantier." },
  { icon: Globe2, title: "Sécurité", description: "Normes de sécurité strictes sur chaque chantier, pour vos équipes et les nôtres." },
  { icon: HeartHandshake, title: "Accompagnement complet", description: "De l'étude à la livraison, un partenaire présent à chaque instant." },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div className="diag-pattern pointer-events-none absolute inset-0" />
      <div className="container-wb relative">
        <SectionHeading
          light
          align="center"
          kicker="Pourquoi choisir Willbric"
          title="L'exigence d'un grand groupe, la proximité d'un partenaire de confiance"
          description="Huit engagements qui font la différence sur chacun de nos chantiers, au Cameroun, en Tunisie et en Allemagne."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="group flex h-full flex-col gap-4 bg-navy-950 p-8 transition-colors duration-300 hover:bg-navy-900">
                <reason.icon
                  size={26}
                  strokeWidth={1.5}
                  className="text-gold-400 transition-transform duration-300 group-hover:scale-110"
                />
                <h3 className="text-base font-semibold text-white">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{reason.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
