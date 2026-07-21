export type Testimonial = {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dr. Serge Kamdem",
    role: "Client particulier — Diaspora",
    location: "Francfort, Allemagne",
    quote:
      "Willbric a construit ma villa à Douala pendant que je vivais à Francfort. Les vidéos hebdomadaires m'ont permis de suivre chaque étape comme si j'étais sur place. Livraison dans les délais, au centime près du budget annoncé.",
    rating: 5,
  },
  {
    name: "Mme Aïcha Ben Salah",
    role: "Directrice, Fondation éducative",
    location: "Tunis, Tunisie",
    quote:
      "Le professionnalisme de l'équipe Willbric sur notre programme scolaire a été exemplaire : rigueur administrative, qualité d'exécution et respect total du cahier des charges.",
    rating: 5,
  },
  {
    name: "M. Jean-Paul Etoundi",
    role: "Investisseur immobilier",
    location: "Douala, Cameroun",
    quote:
      "Nous travaillons avec Willbric Construction depuis trois programmes immobiliers. Transparence financière et qualité de construction en font notre partenaire de référence.",
    rating: 5,
  },
  {
    name: "Ing. Klaus Richter",
    role: "Partenaire technique",
    location: "Berlin, Allemagne",
    quote:
      "Une entreprise qui applique des standards internationaux avec une connaissance fine du terrain local. Rare et précieux.",
    rating: 5,
  },
];
