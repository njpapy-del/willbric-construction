import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const STATS = [
  { value: 250, suffix: "+", label: "Projets réalisés" },
  { value: 150, suffix: "+", label: "Employés" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
  { value: 3, suffix: "", label: "Pays" },
];

export function Stats() {
  return (
    <section className="relative z-10 -mt-20 lg:-mt-24">
      <div className="container-wb">
        <StaggerGroup className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-navy-950 p-8 shadow-2xl card-elevated sm:p-10 lg:grid-cols-4 lg:gap-6">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label} className="flex flex-col items-center gap-2 text-center lg:items-start lg:text-left">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                className="text-4xl font-bold text-gold-400 sm:text-5xl"
              />
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/60 sm:text-sm">
                {stat.label}
              </span>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
