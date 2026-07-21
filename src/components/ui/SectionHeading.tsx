import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <Reveal className={`flex flex-col gap-4 ${alignment}`}>
      <span
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] ${
          light ? "text-gold-400" : "text-gold-600"
        }`}
      >
        <span className="h-px w-8 bg-current" />
        {kicker}
      </span>
      <h2
        className={`max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-xl text-base leading-relaxed ${light ? "text-white/70" : "text-navy-700/80"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
