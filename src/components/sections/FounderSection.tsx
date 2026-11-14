import { SitePhoto } from "@/components/photos/SitePhoto";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/nav";

export function FounderSection({ variant = "compact" }: { variant?: "compact" | "full" }) {
  return (
    <section className="relative overflow-hidden bg-mist-50 py-24 lg:py-32">
      <div className="container-wb grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal direction="left" className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-navy-900/10 shadow-2xl">
            <SitePhoto
              slot="founder"
              fallbackSrc="/images/founder/moudze-william-fodouop.jpg"
              alt={`${COMPANY.founder}, ${COMPANY.founderTitle} de Willbric Construction, sur un chantier`}
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-lg font-semibold text-white">{COMPANY.founder}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-400">{COMPANY.founderTitle}</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-xl border border-gold-500/30 bg-white px-6 py-4 shadow-xl sm:block">
            <p className="font-display text-2xl italic text-navy-900">M. Fodouop</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-navy-500">Signature fondateur</p>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1} className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
            <span className="h-px w-8 bg-current" /> Qui sommes-nous
          </span>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl">
            Une entreprise familiale devenue référence internationale du BTP
          </h2>
          <p className="text-base leading-relaxed text-navy-700/85">
            Fondée par <strong className="text-navy-950">{COMPANY.founder}</strong>, Willbric Construction est
            née d&apos;une conviction simple : bâtir avec exigence, honnêteté et savoir-faire. Depuis Douala,
            l&apos;entreprise s&apos;est développée jusqu&apos;en Tunisie et en Allemagne, portée par une équipe
            de plus de 150 professionnels engagés sur chaque chantier.
          </p>
          <p className="text-base leading-relaxed text-navy-700/85">
            Villas de prestige, bâtiments administratifs, écoles, hôpitaux, routes ou programmes immobiliers :
            chaque projet est mené avec la même rigueur, du premier plan jusqu&apos;à la remise des clés.
          </p>

          {variant === "full" && (
            <blockquote className="border-l-2 border-gold-500 pl-6 text-base italic leading-relaxed text-navy-800">
              « Nous ne construisons pas seulement des bâtiments. Nous construisons la confiance de familles,
              d&apos;institutions et d&apos;investisseurs qui nous confient leurs projets les plus précieux. »
              <footer className="mt-3 text-sm not-italic font-semibold text-navy-950">
                — {COMPANY.founder}, {COMPANY.founderTitle}
              </footer>
            </blockquote>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {COMPANY.countries.map((country) => (
              <span
                key={country}
                className="rounded-full border border-navy-900/15 px-4 py-1.5 text-xs font-medium text-navy-800"
              >
                {country}
              </span>
            ))}
          </div>

          {variant === "compact" && (
            <div className="pt-2">
              <Button href="/a-propos" variant="ghost" className="bg-navy-950 text-white hover:bg-navy-800">
                En savoir plus sur nous
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
