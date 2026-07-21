export type ProjectCategory =
  | "villas"
  | "ecoles"
  | "immeubles"
  | "routes"
  | "hopitaux"
  | "batiments-publics"
  | "renovation";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  country: "Cameroun" | "Tunisie" | "Allemagne";
  description: string;
  /** Real photo path in /public — when absent, the gallery falls back to a styled placeholder. */
  image?: string;
  status?: "Livré" | "En cours";
  year?: number;
  budget?: string;
  tone: "navy" | "gold" | "slate";
};

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  villas: "Villas",
  ecoles: "Écoles",
  immeubles: "Immeubles",
  routes: "Routes",
  hopitaux: "Hôpitaux",
  "batiments-publics": "Bâtiments publics",
  renovation: "Rénovation",
};

// Projets réels Willbric Construction (source : brochure officielle de l'entreprise).
export const PROJECTS: Project[] = [
  {
    slug: "maison-individuelle-douala",
    title: "Maison individuelle",
    category: "villas",
    location: "Douala",
    country: "Cameroun",
    description: "Maison individuelle moderne livrée clé en main à Douala, avec terrasse et finitions soignées.",
    image: "/images/realisations/maison-individuelle-douala.jpg",
    status: "Livré",
    tone: "navy",
  },
  {
    slug: "villa-moderne-yaounde",
    title: "Villa moderne",
    category: "villas",
    location: "Yaoundé",
    country: "Cameroun",
    description: "Villa moderne à étage réalisée par Willbric Construction à Yaoundé, architecture contemporaine.",
    image: "/images/realisations/villa-moderne-yaounde.jpg",
    status: "Livré",
    tone: "gold",
  },
  {
    slug: "villa-en-cours-kribi",
    title: "Villa en cours de construction",
    category: "villas",
    location: "Kribi",
    country: "Cameroun",
    description: "Chantier de villa actuellement en cours de réalisation à Kribi, suivi de près par nos équipes.",
    image: "/images/realisations/villa-en-cours-kribi.jpg",
    status: "En cours",
    tone: "slate",
  },
  {
    slug: "duplex-bafoussam",
    title: "Duplex",
    category: "immeubles",
    location: "Bafoussam",
    country: "Cameroun",
    description: "Duplex en cours de réalisation à Bafoussam, structure en gros œuvre avant finitions.",
    image: "/images/realisations/duplex-bafoussam.jpg",
    status: "En cours",
    tone: "navy",
  },
  {
    slug: "renovation-douala",
    title: "Rénovation",
    category: "renovation",
    location: "Douala",
    country: "Cameroun",
    description: "Projet de rénovation complète d'un bâtiment résidentiel à Douala par les équipes Willbric.",
    image: "/images/realisations/renovation-douala.jpg",
    status: "Livré",
    tone: "gold",
  },
];

export const PROJECT_FILTERS: { label: string; value: ProjectCategory | "tous" }[] = [
  { label: "Tous les projets", value: "tous" },
  { label: "Villas", value: "villas" },
  { label: "Immeubles", value: "immeubles" },
  { label: "Rénovation", value: "renovation" },
  { label: "Écoles", value: "ecoles" },
  { label: "Routes", value: "routes" },
  { label: "Hôpitaux", value: "hopitaux" },
  { label: "Bâtiments publics", value: "batiments-publics" },
];
