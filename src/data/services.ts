export type Service = {
  slug: string;
  icon:
    | "home"
    | "building"
    | "landmark"
    | "graduation-cap"
    | "hospital"
    | "road"
    | "hammer"
    | "clipboard-check"
    | "ruler"
    | "briefcase";
  title: string;
  short: string;
  description: string;
  bullets: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "cle-en-main",
    icon: "home",
    title: "Construction clé en main",
    short: "De l'étude jusqu'à la remise des clés, un interlocuteur unique.",
    description:
      "Willbric Construction prend en charge l'intégralité de votre projet : étude de faisabilité, conception architecturale, obtention du permis de construire, exécution des travaux et livraison. Un seul contrat, un seul interlocuteur, une tranquillité totale.",
    bullets: ["Étude & conception", "Permis de construire", "Suivi vidéo hebdomadaire", "Livraison garantie"],
  },
  {
    slug: "villas",
    icon: "home",
    title: "Villas modernes",
    short: "Des villas contemporaines pensées pour le confort et le prestige.",
    description:
      "Nous concevons et construisons des villas haut de gamme, alliant architecture contemporaine, matériaux nobles et finitions soignées, pour des familles exigeantes au Cameroun, en Tunisie et en Allemagne.",
    bullets: ["Plans sur-mesure", "Matériaux premium", "Domotique & sécurité", "Espaces extérieurs paysagers"],
  },
  {
    slug: "immeubles",
    icon: "building",
    title: "Immeubles & résidences",
    short: "Immeubles résidentiels et mixtes, du studio au standing.",
    description:
      "Conception et réalisation d'immeubles résidentiels, commerciaux et mixtes, avec une exigence constante de qualité structurelle et de rentabilité pour nos investisseurs.",
    bullets: ["Études structurelles", "Optimisation foncière", "Normes parasismiques", "Gestion locative facilitée"],
  },
  {
    slug: "batiments-publics",
    icon: "landmark",
    title: "Bâtiments administratifs",
    short: "Sièges institutionnels et infrastructures publiques.",
    description:
      "Nous accompagnons les administrations, ministères et institutions dans la réalisation de bâtiments publics durables, fonctionnels et représentatifs de l'autorité de l'État.",
    bullets: ["Cahier des charges public", "Conformité aux normes", "Délais contractuels stricts", "Suivi de projet rigoureux"],
  },
  {
    slug: "ecoles",
    icon: "graduation-cap",
    title: "Écoles & salles de classe",
    short: "Des établissements scolaires pensés pour l'avenir.",
    description:
      "Construction d'écoles, de blocs pédagogiques et de salles de classe conformes aux normes éducatives, pour les acteurs publics, privés et les ONG partenaires.",
    bullets: ["Normes pédagogiques", "Accessibilité", "Livraison rapide", "Partenariats ONG"],
  },
  {
    slug: "hopitaux",
    icon: "hospital",
    title: "Hôpitaux & centres de santé",
    short: "Infrastructures sanitaires fiables et évolutives.",
    description:
      "Réalisation d'hôpitaux, cliniques et centres de santé intégrant les contraintes techniques spécifiques du secteur médical, en collaboration avec les autorités sanitaires.",
    bullets: ["Circuits techniques normés", "Fluides médicaux", "Blocs opératoires", "Extension évolutive"],
  },
  {
    slug: "genie-civil",
    icon: "road",
    title: "Génie civil & routes",
    short: "Voiries, ouvrages d'art et infrastructures routières.",
    description:
      "Notre pôle génie civil réalise routes, voiries, ponts et ouvrages d'art, avec un savoir-faire technique éprouvé sur des chantiers de grande envergure.",
    bullets: ["Terrassement", "Ouvrages d'art", "Drainage & assainissement", "Bitumage & voiries"],
  },
  {
    slug: "rehabilitation",
    icon: "hammer",
    title: "Réhabilitation",
    short: "Redonner vie et valeur aux bâtiments existants.",
    description:
      "Réhabilitation et rénovation de bâtiments résidentiels, commerciaux et publics : mise aux normes, extension, modernisation des façades et des espaces intérieurs.",
    bullets: ["Diagnostic technique", "Mise aux normes", "Modernisation énergétique", "Extension de bâti"],
  },
  {
    slug: "promotion-immobiliere",
    icon: "briefcase",
    title: "Promotion immobilière",
    short: "Développement de programmes immobiliers à forte valeur.",
    description:
      "De l'acquisition foncière à la commercialisation, nous développons des programmes immobiliers résidentiels et mixtes pour investisseurs institutionnels et particuliers.",
    bullets: ["Montage financier", "Étude de marché", "Commercialisation", "Gestion d'actifs"],
  },
  {
    slug: "suivi-chantier",
    icon: "clipboard-check",
    title: "Suivi de chantier",
    short: "Un pilotage rigoureux, transparent et documenté.",
    description:
      "Suivi complet de chantier avec reporting régulier, contrôle qualité et respect des délais, y compris à distance grâce à notre suivi vidéo hebdomadaire.",
    bullets: ["Reporting hebdomadaire", "Contrôle qualité", "Suivi vidéo à distance", "Gestion des délais"],
  },
  {
    slug: "etudes-techniques",
    icon: "ruler",
    title: "Études techniques",
    short: "Études de faisabilité, structurelles et architecturales.",
    description:
      "Notre bureau d'études réalise les études de faisabilité, plans architecturaux, calculs de structure et dossiers techniques nécessaires à tout projet de construction.",
    bullets: ["Études de faisabilité", "Plans architecturaux", "Calculs de structure", "Dossiers de permis"],
  },
  {
    slug: "gestion-projets",
    icon: "clipboard-check",
    title: "Gestion de projets",
    short: "Une coordination experte du concept à la livraison.",
    description:
      "Gestion intégrale de projets de construction complexes : coordination des corps de métier, gestion budgétaire, planning et relation avec les parties prenantes.",
    bullets: ["Coordination multi-métiers", "Gestion budgétaire", "Planning maîtrisé", "Reporting client"],
  },
];
