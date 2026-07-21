export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tone: "navy" | "gold" | "slate";
};

export const NEWS: NewsArticle[] = [
  {
    slug: "ouverture-agence-tunis",
    title: "Willbric Construction ouvre une agence à Tunis",
    excerpt:
      "Pour renforcer sa présence en Afrique du Nord, Willbric Construction inaugure son agence de Tunis, dédiée aux projets résidentiels et institutionnels.",
    date: "2026-05-12",
    category: "Développement",
    tone: "navy",
  },
  {
    slug: "livraison-groupe-scolaire-yaounde",
    title: "Livraison du groupe scolaire Excellence à Yaoundé",
    excerpt:
      "Après 11 mois de travaux, le groupe scolaire Excellence a été livré à Nkolbisson, offrant 18 nouvelles salles de classe à plus de 700 élèves.",
    date: "2026-03-02",
    category: "Réalisation",
    tone: "gold",
  },
  {
    slug: "partenariat-diaspora-allemagne",
    title: "Nouveau programme dédié à la diaspora en Allemagne",
    excerpt:
      "Willbric Construction lance un programme d'accompagnement renforcé pour les Camerounais résidant en Allemagne souhaitant construire au pays.",
    date: "2026-01-20",
    category: "Diaspora",
    tone: "slate",
  },
  {
    slug: "certification-qualite-internationale",
    title: "Willbric Construction certifiée selon les standards internationaux",
    excerpt:
      "L'entreprise obtient une certification qualité reconnue, confirmant son engagement pour des standards de construction internationaux.",
    date: "2025-11-08",
    category: "Entreprise",
    tone: "navy",
  },
  {
    slug: "chantier-voirie-bafoussam",
    title: "Lancement du chantier de réhabilitation à Bafoussam",
    excerpt:
      "8 km de voirie urbaine seront réhabilités dans le cadre d'un contrat avec la municipalité de Bafoussam.",
    date: "2025-09-15",
    category: "Génie civil",
    tone: "gold",
  },
  {
    slug: "10-ans-willbric",
    title: "Willbric Construction fête ses 10 ans d'excellence",
    excerpt:
      "Retour sur une décennie de projets menés au Cameroun, en Tunisie et en Allemagne, et sur les ambitions de la prochaine décennie.",
    date: "2025-06-01",
    category: "Entreprise",
    tone: "slate",
  },
];
