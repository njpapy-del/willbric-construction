"use client";

import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/nav";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Bonjour Willbric Construction, je souhaite obtenir des informations sur vos services."
  );

  return (
    <a
      href={`https://wa.me/${COMPANY.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="group fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 hover:scale-110"
    >
      <FaWhatsapp size={28} />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
    </a>
  );
}
