import "server-only";
import { del, list, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";
import { EMPTY_CONFIG, type PhotoConfig } from "./slots";

export const PHOTOS_TAG = "site-photos";
const PREFIX = "config/photos-";

async function readLatest(): Promise<{ config: PhotoConfig; pathnames: string[] }> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { config: EMPTY_CONFIG, pathnames: [] };
  const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
  if (blobs.length === 0) return { config: EMPTY_CONFIG, pathnames: [] };
  const sorted = [...blobs].sort((a, b) => b.pathname.localeCompare(a.pathname));
  const res = await fetch(sorted[0].url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Lecture config photos impossible (${res.status})`);
  const data = (await res.json()) as Partial<PhotoConfig>;
  return {
    config: { slots: data.slots ?? {}, extras: data.extras ?? [] },
    pathnames: sorted.map((b) => b.url),
  };
}

/** Version sans cache, pour l'admin. */
export async function readPhotoConfigFresh(): Promise<PhotoConfig> {
  return (await readLatest()).config;
}

/** Version mise en cache pour le site public, invalidée à chaque modification. */
export const getPhotoConfig = unstable_cache(
  async (): Promise<PhotoConfig> => {
    try {
      return (await readLatest()).config;
    } catch (err) {
      console.error("[photos] lecture config:", err);
      return EMPTY_CONFIG;
    }
  },
  ["site-photos-config"],
  { tags: [PHOTOS_TAG], revalidate: 3600 }
);

/** Écrit une nouvelle version de la config (fichier horodaté) et supprime les anciennes. */
export async function writePhotoConfig(config: PhotoConfig): Promise<void> {
  const { pathnames: oldUrls } = await readLatest();
  const stamp = String(Date.now()).padStart(15, "0");
  await put(`${PREFIX}${stamp}.json`, JSON.stringify(config), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    cacheControlMaxAge: 60,
  });
  if (oldUrls.length) await del(oldUrls).catch(() => {});
}
