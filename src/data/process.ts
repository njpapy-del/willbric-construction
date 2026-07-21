export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Prise de contact",
    description:
      "Vous nous exposez votre projet — par téléphone, WhatsApp, e-mail ou via notre formulaire. Un conseiller dédié vous répond sous 24h.",
  },
  {
    number: "02",
    title: "Étude du projet",
    description:
      "Notre bureau d'études analyse le terrain, le budget et vos besoins pour produire une étude de faisabilité et une proposition détaillée.",
  },
  {
    number: "03",
    title: "Signature",
    description:
      "Contrat clair et transparent, échéancier de paiement détaillé et garanties contractuelles. Aucune mauvaise surprise.",
  },
  {
    number: "04",
    title: "Début des travaux",
    description:
      "Mobilisation du chantier, équipe dédiée et planning précis. Vous recevez un calendrier prévisionnel complet.",
  },
  {
    number: "05",
    title: "Suivi vidéo",
    description:
      "Photos et vidéos hebdomadaires de l'avancement du chantier, accessibles où que vous soyez dans le monde.",
  },
  {
    number: "06",
    title: "Livraison",
    description:
      "Réception des travaux, remise des clés et accompagnement post-livraison. Votre projet devient réalité.",
  },
];
