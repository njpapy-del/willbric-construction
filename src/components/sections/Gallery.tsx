"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, GraduationCap, Home, Hammer, Hospital, Landmark, MapPin, Route, Calendar, Coins } from "lucide-react";
import { CATEGORY_LABELS, PROJECTS, PROJECT_FILTERS, type Project, type ProjectCategory } from "@/data/projects";
import { usePhotoConfig } from "@/components/photos/PhotosProvider";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const CATEGORY_ICONS: Record<ProjectCategory, typeof Home> = {
  villas: Home,
  ecoles: GraduationCap,
  immeubles: Building2,
  routes: Route,
  hopitaux: Hospital,
  "batiments-publics": Landmark,
  renovation: Hammer,
};

type GalleryProps = {
  limit?: number;
  showFilters?: boolean;
};

export function Gallery({ limit, showFilters = true }: GalleryProps) {
  const [active, setActive] = useState<ProjectCategory | "tous">("tous");
  const photoConfig = usePhotoConfig();

  // Projets d'origine (photo éventuellement remplacée depuis l'admin) + photos ajoutées depuis l'admin.
  const allProjects = useMemo<Project[]>(
    () => [
      ...PROJECTS.map((p) => ({ ...p, image: photoConfig.slots[`realisation:${p.slug}`] || p.image })),
      ...photoConfig.extras.map<Project>((e) => ({
        slug: `ajout-${e.id}`,
        title: e.title,
        category: e.category,
        location: e.location,
        country: "Cameroun",
        description: "",
        image: e.src,
        status: e.status,
        tone: "navy",
      })),
    ],
    [photoConfig]
  );

  const filtered = useMemo(() => {
    const list = active === "tous" ? allProjects : allProjects.filter((p) => p.category === active);
    return limit ? list.slice(0, limit) : list;
  }, [active, limit, allProjects]);

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActive(filter.value)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-wide transition-all duration-300 ${
                active === filter.value
                  ? "border-gold-500 bg-gold-500 text-navy-950"
                  : "border-navy-900/15 text-navy-700 hover:border-gold-500 hover:text-gold-600"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      )}

      <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {filtered.map((project) => {
          const Icon = CATEGORY_ICONS[project.category];
          return (
            <StaggerItem key={project.slug}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/8 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${project.location}, ${project.country}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <MediaPlaceholder
                      tone={project.tone}
                      icon={Icon}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      assetHint={`/public/images/realisations/${project.slug}.jpg`}
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-navy-950/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-400 backdrop-blur-sm">
                    {CATEGORY_LABELS[project.category]}
                  </span>
                  {project.status && (
                    <span
                      className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] backdrop-blur-sm ${
                        project.status === "Livré"
                          ? "bg-gold-500/90 text-navy-950"
                          : "bg-white/90 text-navy-800"
                      }`}
                    >
                      {project.status}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="text-lg font-semibold text-navy-950">{project.title}</h3>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-navy-600">
                    <MapPin size={13} className="text-gold-600" />
                    {project.location}
                    {project.location && !project.slug.startsWith("ajout-") ? `, ${project.country}` : ""}
                  </p>
                  {project.description && (
                    <p className="text-sm leading-relaxed text-navy-700/75">{project.description}</p>
                  )}
                  {(project.year || project.budget) && (
                    <div className="mt-auto flex items-center justify-between border-t border-navy-900/8 pt-4 text-xs text-navy-600">
                      {project.year && (
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-gold-600" /> {project.year}
                        </span>
                      )}
                      {project.budget && (
                        <span className="flex items-center gap-1.5 font-semibold text-navy-900">
                          <Coins size={13} className="text-gold-600" /> {project.budget}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-navy-600">Aucun projet dans cette catégorie pour le moment.</p>
      )}
    </div>
  );
}
