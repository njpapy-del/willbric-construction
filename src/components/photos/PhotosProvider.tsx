"use client";

import { createContext, useContext, type ReactNode } from "react";
import { EMPTY_CONFIG, type PhotoConfig } from "@/lib/photos/slots";

const PhotosContext = createContext<PhotoConfig>(EMPTY_CONFIG);

export function PhotosProvider({ config, children }: { config: PhotoConfig; children: ReactNode }) {
  return <PhotosContext.Provider value={config}>{children}</PhotosContext.Provider>;
}

export function usePhotoConfig(): PhotoConfig {
  return useContext(PhotosContext);
}

/** Renvoie la photo choisie dans l'admin pour cet emplacement, sinon la photo par défaut. */
export function usePhoto(slot: string, fallback?: string): string | undefined {
  return useContext(PhotosContext).slots[slot] || fallback;
}
