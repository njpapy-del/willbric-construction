export type NavChild = {
  label: string;
  href: string;
  description: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "À propos",
    href: "/a-propos",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Construction clé en main",
        href: "/construction-cle-en-main",
        description: "De l'étude à la livraison, un accompagnement complet.",
      },
      {
        label: "Villas & résidences",
        href: "/services#villas",
        description: "Villas modernes sur-mesure, au Cameroun et à l'international.",
      },
      {
        label: "Bâtiments administratifs",
        href: "/services#administratif",
        description: "Sièges, ministères, infrastructures publiques.",
      },
      {
        label: "Écoles & hôpitaux",
        href: "/services#social",
        description: "Établissements scolaires et infrastructures sanitaires.",
      },
      {
        label: "Génie civil & routes",
        href: "/services#genie-civil",
        description: "Voiries, ouvrages d'art et infrastructures routières.",
      },
      {
        label: "Promotion immobilière",
        href: "/services#promotion",
        description: "Programmes immobiliers résidentiels et mixtes.",
      },
    ],
  },
  { label: "Réalisations", href: "/realisations" },
  { label: "Diaspora", href: "/diaspora" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

export const COMPANY = {
  name: "WILLBRIC CONSTRUCTION",
  slogan: "Construire l'excellence, bâtir l'avenir.",
  founder: "Moudze Fodouop Wylliam Bricard",
  founderTitle: "Fondateur & Directeur de Projets",
  hq: "Douala, Cameroun",
  countries: ["Cameroun", "Tunisie", "Allemagne"],
  phone: "+237655758030",
  phoneDisplay: "+237 655 758 030",
  whatsapp: "237655758030",
  email: "contact@willbricconstruction.com",
  address: "Douala, Cameroun",
};

export type WhatsAppContact = {
  country: string;
  number: string; // international format, digits only, for wa.me links
  display: string;
};

export const WHATSAPP_NUMBERS: WhatsAppContact[] = [
  { country: "Cameroun", number: "237655758030", display: "+237 655 758 030" },
  { country: "Allemagne", number: "491784167334", display: "+49 178 416 7334" },
  { country: "Allemagne", number: "4915218025273", display: "+49 152 1802 5273" },
];
