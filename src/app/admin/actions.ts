"use server";

import { del } from "@vercel/blob";
import { revalidatePath, revalidateTag } from "next/cache";
import { CATEGORY_LABELS, type ProjectCategory } from "@/data/projects";
import { checkPassword, createSession, destroySession, isAdmin } from "@/lib/photos/auth";
import { PHOTO_SLOTS, isBlobUrl, type PhotoConfig } from "@/lib/photos/slots";
import { PHOTOS_TAG, readPhotoConfigFresh, writePhotoConfig } from "@/lib/photos/store";

export type ActionResult = { ok: true; config: PhotoConfig } | { ok: false; error: string };

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Session expirée — reconnectez-vous.");
}

async function removeBlob(url: string | undefined) {
  if (url && isBlobUrl(url)) await del(url).catch(() => {});
}

async function commit(config: PhotoConfig): Promise<ActionResult> {
  await writePhotoConfig(config);
  revalidateTag(PHOTOS_TAG);
  revalidatePath("/", "layout");
  return { ok: true, config };
}

async function run(fn: () => Promise<ActionResult>): Promise<ActionResult> {
  try {
    await requireAdmin();
    return await fn();
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inattendue" };
  }
}

export async function loginAction(_prev: string | null, formData: FormData): Promise<string | null> {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800));
    return "Mot de passe incorrect.";
  }
  await createSession();
  revalidatePath("/admin");
  return null;
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  revalidatePath("/admin");
}

export async function setSlotPhoto(slot: string, url: string): Promise<ActionResult> {
  return run(async () => {
    if (!PHOTO_SLOTS.some((s) => s.key === slot)) throw new Error("Emplacement inconnu.");
    if (!isBlobUrl(url)) throw new Error("URL de photo invalide.");
    const config = await readPhotoConfigFresh();
    const previous = config.slots[slot];
    const next = { ...config, slots: { ...config.slots, [slot]: url } };
    const res = await commit(next);
    if (previous !== url) await removeBlob(previous);
    return res;
  });
}

export async function resetSlotPhoto(slot: string): Promise<ActionResult> {
  return run(async () => {
    const config = await readPhotoConfigFresh();
    const previous = config.slots[slot];
    const slots = { ...config.slots };
    delete slots[slot];
    const res = await commit({ ...config, slots });
    await removeBlob(previous);
    return res;
  });
}

export async function addExtraPhoto(input: {
  url: string;
  title: string;
  location: string;
  category: string;
  status: string;
}): Promise<ActionResult> {
  return run(async () => {
    if (!isBlobUrl(input.url)) throw new Error("URL de photo invalide.");
    const title = input.title.trim().slice(0, 120);
    if (!title) throw new Error("Le titre est obligatoire.");
    if (!(input.category in CATEGORY_LABELS)) throw new Error("Catégorie invalide.");
    const config = await readPhotoConfigFresh();
    const extra = {
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      src: input.url,
      title,
      location: input.location.trim().slice(0, 120),
      category: input.category as ProjectCategory,
      status: input.status === "Livré" || input.status === "En cours" ? input.status : undefined,
    } as const;
    return commit({ ...config, extras: [...config.extras, extra] });
  });
}

export async function deleteExtraPhoto(id: string): Promise<ActionResult> {
  return run(async () => {
    const config = await readPhotoConfigFresh();
    const target = config.extras.find((e) => e.id === id);
    const res = await commit({ ...config, extras: config.extras.filter((e) => e.id !== id) });
    await removeBlob(target?.src);
    return res;
  });
}
