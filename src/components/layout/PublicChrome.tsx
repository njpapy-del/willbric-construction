"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Masque la navigation publique (menu, pied de page, boutons flottants) sur /admin. */
export function PublicChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
