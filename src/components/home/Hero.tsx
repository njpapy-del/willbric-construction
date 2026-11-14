"use client";

import { useEffect, useRef } from "react";
import { SitePhoto } from "@/components/photos/SitePhoto";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

const WORDS = ["Construisons", "ensemble", "l'avenir."];

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;
    const words = headlineRef.current.querySelectorAll("[data-word]");
    gsap.fromTo(
      words,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.12,
        delay: 0.35,
      }
    );
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.16),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(58,96,136,0.35),transparent_50%)]" />
        <div className="diag-pattern absolute inset-0" />
        <SitePhoto
          slot="hero"
          fallbackSrc="/images/team/equipe-chantier.jpg"
          alt="L'équipe Willbric Construction sur un chantier"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_25%] opacity-60"
        />
        {/* Vraie vidéo drone à venir : déposer /public/videos/hero-drone.mp4 (voir ASSETS.md) pour la faire apparaître automatiquement au-dessus de la photo. */}
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/hero-drone.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-transparent to-navy-950/40" />
        <div className="bg-noise absolute inset-0" />
      </div>

      <div className="container-wb relative flex w-full flex-col gap-10 pb-24 pt-48 lg:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-500/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 backdrop-blur-sm"
        >
          Cameroun · Tunisie · Allemagne
        </motion.span>

        <h1
          ref={headlineRef}
          className="max-w-4xl text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          {WORDS.map((word, i) => (
            <span key={i} className="mr-4 inline-block overflow-hidden align-bottom last:text-gradient-gold">
              <span data-word className="inline-block">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="max-w-xl text-lg leading-relaxed text-white/75"
        >
          Votre partenaire de confiance pour tous vos projets de construction au Cameroun, en Tunisie et en
          Allemagne.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-wrap items-center gap-4"
        >
          <Button href="/realisations" variant="gold">
            Découvrir nos réalisations
          </Button>
          <Button href="/devis" variant="outline">
            Demander un devis
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 right-8 hidden flex-col items-center gap-2 text-white/50 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Défiler</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
