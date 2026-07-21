import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SERVICE_ICONS } from "@/lib/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

type ServicesGridProps = {
  limit?: number;
  showHeading?: boolean;
  showCta?: boolean;
};

export function ServicesGrid({ limit, showHeading = true, showCta = false }: ServicesGridProps) {
  const services = limit ? SERVICES.slice(0, limit) : SERVICES;

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-wb">
        {showHeading && (
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Nos services"
              title="Un savoir-faire complet, du plan à la livraison"
              description="Willbric Construction couvre l'ensemble des besoins en BTP : constructions résidentielles, institutionnelles, infrastructures et accompagnement de projet."
            />
            {showCta && (
              <Button href="/services" variant="ghost" className="bg-navy-950 text-white hover:bg-navy-800 shrink-0">
                Tous nos services
              </Button>
            )}
          </div>
        )}

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <StaggerItem key={service.slug}>
                <Link
                  id={service.slug}
                  href={`/services#${service.slug}`}
                  className="group flex h-full scroll-mt-32 flex-col gap-5 rounded-2xl border border-navy-900/8 bg-mist-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:bg-navy-950 hover:shadow-2xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-navy-950 transition-colors duration-300 group-hover:text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-navy-700/75 transition-colors duration-300 group-hover:text-white/65">
                      {service.short}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
