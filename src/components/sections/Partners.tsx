import { PARTNERS } from "@/data/partners";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Partners() {
  const loop = [...PARTNERS, ...PARTNERS];

  return (
    <section className="overflow-hidden bg-mist-50 py-20 lg:py-24">
      <div className="container-wb mb-12">
        <SectionHeading
          align="center"
          kicker="Ils nous font confiance"
          title="Nos partenaires institutionnels et financiers"
        />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-mist-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-mist-50 to-transparent" />
        <div className="flex w-max animate-marquee gap-4">
          {loop.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex w-64 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-navy-900/8 bg-white px-6 py-8 text-center"
            >
              <span className="font-display text-lg font-semibold text-navy-900">{partner.name}</span>
              <span className="text-xs text-navy-600">{partner.sector}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
