import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY, WHATSAPP_NUMBERS } from "@/data/nav";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez Willbric Construction : téléphone, WhatsApp, e-mail ou formulaire. Notre équipe vous répond sous 24h.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        crumb="Contact"
        title="Parlons de votre projet"
        description="Notre équipe est disponible pour répondre à toutes vos questions, où que vous soyez dans le monde."
      />

      <section className="bg-white py-24 lg:py-32">
        <div className="container-wb grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal direction="left" className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 rounded-2xl border border-navy-900/8 bg-mist-50 p-8">
              <ContactItem icon={Phone} label="Téléphone" value={COMPANY.phoneDisplay} href={`tel:${COMPANY.phone}`} />
              <ContactItem icon={Mail} label="E-mail" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
              <ContactItem icon={MapPin} label="Adresse" value={COMPANY.address} />
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-navy-900/8 bg-mist-50 p-8">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-navy-600">
                <FaWhatsapp className="text-[#25D366]" size={16} /> WhatsApp
              </p>
              {WHATSAPP_NUMBERS.map((contact) => (
                <a
                  key={contact.number}
                  href={`https://wa.me/${contact.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-white"
                >
                  <span className="text-xs text-navy-600">{contact.country}</span>
                  <span className="text-sm font-semibold text-navy-950">{contact.display}</span>
                </a>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-navy-900/8">
              <iframe
                title="Localisation Willbric Construction — Douala, Cameroun"
                src="https://www.google.com/maps?q=Douala,Cameroun&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href="/documents/willbric-construction-brochure.png"
              download
              className="flex items-center justify-center gap-2 rounded-2xl border border-gold-500/40 bg-navy-950 px-6 py-4 text-sm font-semibold text-gold-400 transition-colors duration-300 hover:bg-navy-900"
            >
              <Download size={18} /> Télécharger notre brochure
            </a>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-400">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs uppercase tracking-wide text-navy-600">{label}</p>
        <p className="text-sm font-semibold text-navy-950">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      {content}
    </a>
  );
}
