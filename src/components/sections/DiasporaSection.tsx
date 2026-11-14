import { Camera, CheckCircle2, PlaneTakeoff } from "lucide-react";
import { SitePhoto } from "@/components/photos/SitePhoto";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

const GUARANTEES = ["Respect du budget", "Respect des délais", "Transparence", "Livraison clé en main"];

export function DiasporaSection({ variant = "compact" }: { variant?: "compact" | "full" }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(212,175,55,0.14),transparent_50%)]" />
      <div className="container-wb relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal direction="left" className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
            <PlaneTakeoff size={14} /> Diaspora
          </span>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
            Vous vivez en Allemagne, en France, en Belgique ou ailleurs ?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-white/70">
            Nous construisons votre maison au Cameroun pendant que vous restez à l&apos;étranger. Nous vous
            envoyons des photos et des vidéos chaque semaine, pour que vous suiviez votre chantier comme si
            vous y étiez.
          </p>

          <ul className="grid grid-cols-2 gap-3 pt-2">
            {GUARANTEES.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/85">
                <CheckCircle2 size={16} className="shrink-0 text-gold-400" />
                {item}
              </li>
            ))}
          </ul>

          {variant === "full" && (
            <p className="max-w-xl text-base leading-relaxed text-white/70">
              Étude, conception, obtention du permis, construction, suivi vidéo hebdomadaire et livraison clé en
              main : nous gérons l&apos;intégralité de votre projet, de la première esquisse à la remise des clés.
            </p>
          )}

          <div className="pt-2">
            <Button href="/diaspora" variant="gold">
              Construire à distance
            </Button>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1} className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <SitePhoto
              slot="diaspora"
              alt="Suivi vidéo à distance d'un chantier Willbric Construction"
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
              empty={
                <MediaPlaceholder
                  tone="gold"
                  icon={Camera}
                  className="h-full w-full"
                  assetHint="/public/images/diaspora/suivi-video-chantier.jpg"
                />
              }
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-gold-500/30 bg-white px-6 py-4 shadow-xl sm:block">
            <p className="text-2xl font-bold text-navy-950">100%</p>
            <p className="text-xs text-navy-600">Chantiers suivis à distance</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
