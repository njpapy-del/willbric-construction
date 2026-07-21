import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY, WHATSAPP_NUMBERS } from "@/data/nav";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="bg-mist-50 py-24 lg:py-28">
      <div className="container-wb">
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy-950 px-8 py-14 text-white sm:px-14 lg:px-20 lg:py-20">
          <div className="diag-pattern pointer-events-none absolute inset-0" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div className="flex flex-col gap-5">
              <h2 className="max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
                Prêt à construire votre prochain projet avec nous ?
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-white/70">
                Contactez notre équipe pour un premier échange gratuit. Nous répondons sous 24h, où que vous
                soyez dans le monde.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button href="/devis" variant="gold">
                  Demander un devis
                </Button>
                <Button href="/contact" variant="outline">
                  Nous contacter
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-3 text-sm text-white/85 hover:text-gold-400">
                <Phone size={17} className="text-gold-400" /> {COMPANY.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-sm text-white/85 hover:text-gold-400">
                <Mail size={17} className="text-gold-400" /> {COMPANY.email}
              </a>
              <p className="flex items-center gap-3 text-sm text-white/85">
                <MapPin size={17} className="shrink-0 text-gold-400" /> {COMPANY.address}
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wide text-white/50">
                  <FaWhatsapp size={15} className="text-gold-400" /> WhatsApp
                </p>
                <div className="flex flex-col gap-2">
                  {WHATSAPP_NUMBERS.map((contact) => (
                    <a
                      key={contact.number}
                      href={`https://wa.me/${contact.number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm text-white/85 hover:text-gold-400"
                    >
                      <span className="text-xs text-white/50">{contact.country}</span>
                      <span>{contact.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
