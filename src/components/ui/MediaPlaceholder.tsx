import type { LucideIcon } from "lucide-react";
import { Building2 } from "lucide-react";

type Tone = "navy" | "gold" | "slate";

const TONE_GRADIENTS: Record<Tone, string> = {
  navy: "from-navy-900 via-navy-800 to-navy-950",
  gold: "from-navy-950 via-navy-800 to-gold-700/40",
  slate: "from-navy-800 via-navy-900 to-navy-950",
};

type MediaPlaceholderProps = {
  tone?: Tone;
  icon?: LucideIcon;
  className?: string;
  /** Dev-facing note on which real asset should replace this placeholder — not shown as UI copy. */
  assetHint?: string;
};

/**
 * Premium visual stand-in used wherever a real photo/video asset is not yet available.
 * Swap by replacing the parent usage with next/image or a <video> pointing at the
 * path noted in `assetHint` (see /public/images and /public/videos structure).
 */
export function MediaPlaceholder({
  tone = "navy",
  icon: Icon = Building2,
  className = "",
  assetHint,
}: MediaPlaceholderProps) {
  return (
    <div
      title={assetHint}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${TONE_GRADIENTS[tone]} ${className}`}
    >
      <div className="diag-pattern absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.18),transparent_55%)]" />
      <span className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l border-t border-gold-400/40" />
      <span className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b border-r border-gold-400/40" />
      <Icon className="relative h-10 w-10 text-white/25" strokeWidth={1.25} />
    </div>
  );
}
