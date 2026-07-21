import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { FounderSection } from "@/components/sections/FounderSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { PortfolioTeaser } from "@/components/sections/PortfolioTeaser";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { DiasporaSection } from "@/components/sections/DiasporaSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Partners } from "@/components/sections/Partners";
import { NewsGrid } from "@/components/sections/NewsGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Willbric Construction — Construire l'excellence, bâtir l'avenir",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FounderSection variant="compact" />
      <ServicesGrid limit={6} showCta />
      <WhyUs />
      <PortfolioTeaser />
      <ProcessSteps />
      <DiasporaSection variant="compact" />
      <Testimonials />
      <Partners />
      <NewsGrid limit={3} />
      <ContactCTA />
    </>
  );
}
