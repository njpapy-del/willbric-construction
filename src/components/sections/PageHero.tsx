import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  kicker: string;
  title: string;
  description?: string;
  crumb: string;
};

export function PageHero({ kicker, title, description, crumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-40 text-white lg:pb-24 lg:pt-48">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(212,175,55,0.14),transparent_45%)]" />
      <div className="diag-pattern pointer-events-none absolute inset-0" />
      <div className="container-wb relative flex flex-col gap-5">
        <Reveal className="flex items-center gap-2 text-xs text-white/50">
          <Link href="/" className="hover:text-gold-400">
            Accueil
          </Link>
          <ChevronRight size={12} />
          <span className="text-gold-400">{crumb}</span>
        </Reveal>
        <Reveal delay={0.05}>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
            <span className="h-px w-8 bg-current" /> {kicker}
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        </Reveal>
        {description && (
          <Reveal delay={0.15}>
            <p className="max-w-xl text-base leading-relaxed text-white/70">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
