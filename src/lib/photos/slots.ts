import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { NEWS } from "@/data/news";

/** Un emplacement photo du site, modifiable depuis /admin. */
export type PhotoSlot = {
  key: string;
  label: string;
  section: string;
  /** Photo d'origine livrée avec le site (dans /public), si elle existe. */
  defaultSrc?: string;
};

export const PHOTO_SLOTS: PhotoSlot[] = [
  {
    key: "hero",
    label: "Grande photo d'accueil (fond du haut de page)",
    section: "Accueil",
    defaultSrc: "/images/team/equipe-chantier.jpg",
  },
  {
    key: "founder",
    label: "Photo du fondateur",
    section: "Accueil & À propos",
    defaultSrc: "/images/founder/moudze-william-fodouop.jpg",
  },
  {
    key: "diaspora",
    label: "Illustration section Diaspora",
    section: "Accueil & Diaspora",
  },
  ...PROJECTS.map((p) => ({
    key: `realisation:${p.slug}`,
    label: `${p.title} — ${p.location}`,
    section: "Réalisations",
    defaultSrc: p.image,
  })),
  ...NEWS.map((n) => ({
    key: `actualite:${n.slug}`,
    label: n.title,
    section: "Actualités",
  })),
];

/** Photo ajoutée depuis l'admin dans la galerie des réalisations. */
export type ExtraPhoto = {
  id: string;
  src: string;
  title: string;
  location: string;
  category: ProjectCategory;
  status?: "Livré" | "En cours";
};

export type PhotoConfig = {
  /** clé d'emplacement → URL de la photo de remplacement */
  slots: Record<string, string>;
  extras: ExtraPhoto[];
};

export const EMPTY_CONFIG: PhotoConfig = { slots: {}, extras: [] };

export function isBlobUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}
