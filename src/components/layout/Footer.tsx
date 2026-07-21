import Image from "next/image";
import Link from "next/link";
import { Download, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, NAV_ITEMS } from "@/data/nav";
import { SERVICES } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="diag-pattern pointer-events-none absolute inset-0" />
      <div className="container-wb relative grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="flex flex-col gap-5">
          <Image
            src="/images/logo/willbric-logo-light.png"
            alt="Willbric Construction"
            width={358}
            height={238}
            className="h-14 w-auto"
          />
          <p className="max-w-sm text-sm leading-relaxed text-white/60">
            Entreprise internationale de BTP présente au Cameroun, en Tunisie et en Allemagne. Construire
            l&apos;excellence, bâtir l&apos;avenir — depuis Douala et pour le monde entier.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Réseau social"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-200 hover:border-gold-500 hover:text-gold-400"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Navigation</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/65">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors duration-200 hover:text-gold-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Services</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/65">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className="transition-colors duration-200 hover:text-gold-400">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Contact</h3>
          <ul className="flex flex-col gap-4 text-sm text-white/65">
            <li className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-400" />
              <span>{COMPANY.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-gold-400" />
              <span>{COMPANY.phoneDisplay}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={17} className="shrink-0 text-gold-400" />
              <span>{COMPANY.email}</span>
            </li>
            <li>
              <a
                href="/documents/willbric-construction-brochure.png"
                download
                className="flex items-center gap-2 text-gold-400 transition-colors duration-200 hover:text-gold-300"
              >
                <Download size={16} /> Télécharger notre brochure
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-wb flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 sm:flex-row">
          <p>
            © {year} Willbric Construction. Fondée par {COMPANY.founder}. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-gold-400">
              Mentions légales
            </Link>
            <Link href="/contact" className="hover:text-gold-400">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
