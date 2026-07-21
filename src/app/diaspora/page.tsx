import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { DiasporaSection } from "@/components/sections/DiasporaSection";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Diaspora — Construire au Cameroun depuis l'étranger",
  description:
    "Vous vivez en Allemagne, en France, en Belgique ou ailleurs ? Willbric Construction construit votre maison au Cameroun avec suivi vidéo hebdomadaire et livraison clé en main.",
  path: "/diaspora",
});

const FAQ_ITEMS = [
  {
    question: "Comment puis-je suivre l'avancement de mon chantier depuis l'étranger ?",
    answer:
      "Nous vous envoyons des photos et vidéos chaque semaine par WhatsApp ou e-mail, ainsi qu'un rapport d'avancement détaillé. Vous pouvez également demander un appel vidéo en direct depuis le chantier.",
  },
  {
    question: "Dois-je me déplacer au Cameroun pour lancer mon projet ?",
    answer:
      "Non. L'ensemble du processus — étude, conception, permis, signature du contrat et suivi des travaux — peut être géré à distance. Une visite lors de la livraison est recommandée mais non obligatoire.",
  },
  {
    question: "Comment se déroule le paiement ?",
    answer:
      "Un échéancier de paiement clair est défini dans le contrat, avec des versements liés à l'avancement réel des travaux, validés par des rapports photo et vidéo.",
  },
  {
    question: "Willbric Construction s'occupe-t-il du permis de construire ?",
    answer:
      "Oui, nous gérons l'intégralité des démarches administratives nécessaires à l'obtention de votre permis de construire.",
  },
  {
    question: "Puis-je faire confiance à un accompagnement à distance ?",
    answer:
      "Notre priorité est la confiance et la transparence. Chaque étape est documentée, chaque paiement est justifié, et nous garantissons contractuellement le respect du budget et des délais.",
  },
];

export default function DiasporaPage() {
  return (
    <>
      <PageHero
        kicker="Diaspora"
        crumb="Diaspora"
        title="Construisez votre maison au Cameroun, où que vous soyez dans le monde"
        description="Willbric Construction accompagne les Camerounais de la diaspora à chaque étape de leur projet, avec un suivi vidéo hebdomadaire et une transparence totale."
      />
      <DiasporaSection variant="full" />
      <ProcessSteps />
      <Testimonials />
      <section className="bg-mist-50 py-24 lg:py-32">
        <div className="container-wb">
          <SectionHeading align="center" kicker="Questions fréquentes" title="Tout ce que vous devez savoir" />
          <div className="mt-14">
            <Faq items={FAQ_ITEMS} />
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
