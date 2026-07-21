import { PROCESS_STEPS } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps() {
  return (
    <section className="bg-mist-50 py-24 lg:py-32">
      <div className="container-wb">
        <SectionHeading
          align="center"
          kicker="Construction clé en main"
          title="Un processus simple, transparent et maîtrisé"
          description="De la prise de contact à la remise des clés, nous vous accompagnons à chaque étape avec la même rigueur."
        />

        <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="pointer-events-none absolute inset-x-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-navy-900/15 to-transparent lg:block" />
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.08} className="relative flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm border border-navy-900/8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 font-display text-lg font-bold text-gold-400">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-navy-950">{step.title}</h3>
              <p className="text-sm leading-relaxed text-navy-700/75">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
