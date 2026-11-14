import Link from "next/link";
import { ArrowRight, Newspaper, Calendar } from "lucide-react";
import { SitePhoto } from "@/components/photos/SitePhoto";
import { NEWS } from "@/data/news";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export function NewsGrid({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const articles = limit ? NEWS.slice(0, limit) : NEWS;

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-wb">
        {showHeading && (
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Actualités"
              title="Nos derniers chantiers et actualités"
              description="Suivez le développement de Willbric Construction au Cameroun, en Tunisie et en Allemagne."
            />
            <Button href="/actualites" variant="ghost" className="bg-navy-950 text-white hover:bg-navy-800 shrink-0">
              Toutes les actualités
            </Button>
          </div>
        )}

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <StaggerItem key={article.slug}>
              <Link href={`/actualites#${article.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/8 bg-white shadow-sm">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SitePhoto
                    slot={`actualite:${article.slug}`}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    empty={
                      <MediaPlaceholder
                        tone={article.tone}
                        icon={Newspaper}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                        assetHint={`/public/images/actualites/${article.slug}.jpg`}
                      />
                    }
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-950/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-400 backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="flex items-center gap-1.5 text-xs text-navy-600">
                    <Calendar size={13} className="text-gold-600" /> {formatDate(article.date)}
                  </p>
                  <h3 className="text-lg font-semibold leading-snug text-navy-950 transition-colors duration-300 group-hover:text-gold-600">
                    {article.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-navy-700/75">{article.excerpt}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-gold-600">
                    Lire la suite
                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
