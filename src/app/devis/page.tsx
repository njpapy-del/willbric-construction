import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { DevisForm } from "@/components/forms/DevisForm";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Demande de devis",
  description:
    "Demandez un devis gratuit pour votre projet de construction avec Willbric Construction. Réponse sous 24h ouvrées.",
  path: "/devis",
});

const BENEFITS = [
  "Réponse sous 24h ouvrées",
  "Première estimation gratuite",
  "Étude personnalisée de votre projet",
  "Accompagnement dédié, même depuis l'étranger",
];

export default function DevisPage() {
  return (
    <>
      <PageHero
        kicker="Demande de devis"
        crumb="Devis"
        title="Obtenez une estimation pour votre projet"
        description="Remplissez le formulaire ci-dessous et notre équipe reviendra vers vous rapidement avec une première proposition."
      />

      <section className="bg-white py-24 lg:py-32">
        <div className="container-wb grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal direction="left" className="flex flex-col gap-6">
            <h2 className="text-2xl font-semibold text-navy-950">Pourquoi demander un devis chez nous ?</h2>
            <ul className="flex flex-col gap-4">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm text-navy-700/85">
                  <CheckCircle2 size={18} className="shrink-0 text-gold-600" />
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-2xl border border-navy-900/8 bg-mist-50 p-6">
              <p className="text-sm leading-relaxed text-navy-700/80">
                Vous préférez échanger directement ? Contactez-nous par téléphone ou WhatsApp — nos conseillers
                sont disponibles pour répondre à toutes vos questions.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <DevisForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
