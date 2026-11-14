"use client";

import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";
import { usePhoto } from "./PhotosProvider";

type SitePhotoProps = Omit<ImageProps, "src" | "placeholder"> & {
  slot: string;
  fallbackSrc?: string;
  /** Affiché quand aucune photo n'est définie pour cet emplacement. */
  empty?: ReactNode;
};

/** Image du site remplaçable depuis /admin. */
export function SitePhoto({ slot, fallbackSrc, empty, alt, ...rest }: SitePhotoProps) {
  const src = usePhoto(slot, fallbackSrc);
  if (!src) return <>{empty ?? null}</>;
  return <Image key={src} src={src} alt={alt} {...rest} />;
}
