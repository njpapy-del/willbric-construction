"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { upload } from "@vercel/blob/client";
import { ExternalLink, ImagePlus, Loader2, LogOut, RotateCcw, Trash2, Upload } from "lucide-react";
import { CATEGORY_LABELS } from "@/data/projects";
import { PHOTO_SLOTS, type PhotoConfig, type PhotoSlot } from "@/lib/photos/slots";
import {
  addExtraPhoto,
  deleteExtraPhoto,
  logoutAction,
  resetSlotPhoto,
  setSlotPhoto,
  type ActionResult,
} from "./actions";

const ACCEPT = "image/jpeg,image/png,image/webp";
const MAX_SIDE = 2400;

/** Redimensionne / compresse la photo dans le navigateur avant envoi (photos de téléphone souvent > 5 Mo). */
async function prepareImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) throw new Error("Le fichier choisi n'est pas une image.");
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

async function uploadPhoto(file: File): Promise<string> {
  const prepared = await prepareImage(file);
  const safeName = prepared.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const blob = await upload(`photos/${safeName}`, prepared, {
    access: "public",
    handleUploadUrl: "/api/admin/upload",
    contentType: prepared.type,
  });
  return blob.url;
}

export function AdminDashboard({ initialConfig }: { initialConfig: PhotoConfig }) {
  const [config, setConfig] = useState(initialConfig);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const sections = useMemo(() => {
    const map = new Map<string, PhotoSlot[]>();
    for (const slot of PHOTO_SLOTS) map.set(slot.section, [...(map.get(slot.section) ?? []), slot]);
    return [...map.entries()];
  }, []);

  async function apply(key: string, fn: () => Promise<ActionResult>, success: string) {
    setBusy(key);
    setMessage(null);
    try {
      const res = await fn();
      if (res.ok) {
        setConfig(res.config);
        setMessage({ type: "ok", text: success });
      } else {
        setMessage({ type: "error", text: res.error });
      }
    } catch (err) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Erreur inattendue" });
    } finally {
      setBusy(null);
    }
  }

  const customCount = Object.keys(config.slots).length;

  return (
    <div className="min-h-[100svh] bg-mist-50 text-navy-900">
      <header className="sticky top-0 z-20 border-b border-navy-900/10 bg-navy-950 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Willbric Construction</p>
            <h1 className="text-lg font-semibold">Gestion des photos</h1>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-sm hover:border-gold-400"
            >
              <ExternalLink size={15} /> Voir le site
            </a>
            <form action={logoutAction}>
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20">
                <LogOut size={15} /> Déconnexion
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Stat label="Emplacements photo" value={PHOTO_SLOTS.length} />
          <Stat label="Photos remplacées" value={customCount} />
          <Stat label="Photos ajoutées (galerie)" value={config.extras.length} />
        </div>

        {message && (
          <div
            role="status"
            className={`mb-6 rounded-lg px-4 py-3 text-sm ${
              message.type === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <AddExtraForm
          busy={busy === "add"}
          onAdd={(data) =>
            apply(
              "add",
              async () => addExtraPhoto({ ...data, url: await uploadPhoto(data.file) }),
              "Photo ajoutée à la galerie des réalisations. Elle est visible sur le site."
            )
          }
        />

        {config.extras.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-semibold text-navy-950">Photos ajoutées — Réalisations</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {config.extras.map((extra) => (
                <article key={extra.id} className="overflow-hidden rounded-xl border border-navy-900/10 bg-white shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={extra.src} alt={extra.title} className="aspect-[4/3] w-full object-cover" />
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{extra.title}</p>
                      <p className="text-xs text-navy-600">
                        {CATEGORY_LABELS[extra.category]}
                        {extra.location ? ` · ${extra.location}` : ""}
                        {extra.status ? ` · ${extra.status}` : ""}
                      </p>
                    </div>
                    <button
                      disabled={busy !== null}
                      onClick={() => {
                        if (confirm(`Supprimer « ${extra.title} » du site ?`))
                          apply(`del:${extra.id}`, () => deleteExtraPhoto(extra.id), "Photo supprimée du site.");
                      }}
                      className="shrink-0 rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-40"
                      aria-label="Supprimer"
                    >
                      {busy === `del:${extra.id}` ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {sections.map(([section, slots]) => (
          <section key={section} className="mb-12">
            <h2 className="mb-4 text-xl font-semibold text-navy-950">{section}</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {slots.map((slot) => (
                <SlotCard
                  key={slot.key}
                  slot={slot}
                  customSrc={config.slots[slot.key]}
                  busy={busy === slot.key}
                  disabled={busy !== null}
                  onReplace={(file) =>
                    apply(
                      slot.key,
                      async () => setSlotPhoto(slot.key, await uploadPhoto(file)),
                      `Photo « ${slot.label} » mise à jour sur le site.`
                    )
                  }
                  onReset={() =>
                    apply(slot.key, () => resetSlotPhoto(slot.key), `Photo d'origine rétablie pour « ${slot.label} ».`)
                  }
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-navy-900/10 bg-white p-5 shadow-sm">
      <p className="text-3xl font-bold text-navy-950">{value}</p>
      <p className="text-xs uppercase tracking-wider text-navy-600">{label}</p>
    </div>
  );
}

function SlotCard({
  slot,
  customSrc,
  busy,
  disabled,
  onReplace,
  onReset,
}: {
  slot: PhotoSlot;
  customSrc?: string;
  busy: boolean;
  disabled: boolean;
  onReplace: (file: File) => void;
  onReset: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const src = customSrc || slot.defaultSrc;
  const status = customSrc ? "Photo remplacée" : slot.defaultSrc ? "Photo d'origine" : "Aucune photo";

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-navy-900/10 bg-white shadow-sm">
      <div className="relative aspect-[4/3] bg-navy-900">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={slot.label} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-white/50">Visuel par défaut (motif)</div>
        )}
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
            customSrc ? "bg-gold-500 text-navy-950" : "bg-white/90 text-navy-800"
          }`}
        >
          {status}
        </span>
        {busy && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy-950/60 text-white">
            <Loader2 className="animate-spin" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-sm font-semibold leading-snug">{slot.label}</p>
        <div className="mt-auto flex flex-wrap gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) onReplace(file);
            }}
          />
          <button
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-950 px-3 py-2 text-sm font-medium text-white hover:bg-navy-800 disabled:opacity-40"
          >
            <Upload size={15} /> {src ? "Changer" : "Ajouter"}
          </button>
          {customSrc && (
            <button
              disabled={disabled}
              onClick={() => {
                if (confirm("Retirer la photo remplacée et revenir à l'originale ?")) onReset();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy-900/15 px-3 py-2 text-sm hover:border-gold-500 disabled:opacity-40"
            >
              <RotateCcw size={15} /> {slot.defaultSrc ? "Remettre l'originale" : "Retirer"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function AddExtraForm({
  busy,
  onAdd,
}: {
  busy: boolean;
  onAdd: (data: { file: File; title: string; location: string; category: string; status: string }) => Promise<void>;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  return (
    <section className="mb-12 rounded-2xl border border-gold-500/30 bg-white p-6 shadow-sm">
      <h2 className="mb-1 flex items-center gap-2 text-xl font-semibold text-navy-950">
        <ImagePlus className="text-gold-600" /> Ajouter une photo à la galerie « Réalisations »
      </h2>
      <p className="mb-5 text-sm text-navy-600">La photo apparaîtra sur la page Réalisations, avec son titre et sa catégorie.</p>
      <form
        ref={formRef}
        className="grid gap-4 md:grid-cols-[200px_1fr]"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const file = fd.get("file");
          if (!(file instanceof File) || file.size === 0) return;
          startTransition(async () => {
            await onAdd({
              file,
              title: String(fd.get("title") ?? ""),
              location: String(fd.get("location") ?? ""),
              category: String(fd.get("category") ?? "villas"),
              status: String(fd.get("status") ?? ""),
            });
            formRef.current?.reset();
            setPreview(null);
          });
        }}
      >
        <label className="flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-navy-900/20 bg-mist-50 text-center text-sm text-navy-600 hover:border-gold-500">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Aperçu" className="h-full w-full object-cover" />
          ) : (
            <span className="px-3">Cliquer pour choisir une photo</span>
          )}
          <input
            name="file"
            type="file"
            accept={ACCEPT}
            required
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setPreview(f ? URL.createObjectURL(f) : null);
            }}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Titre *">
            <input name="title" required maxLength={120} placeholder="Ex. Villa R+1" className={inputCls} />
          </Field>
          <Field label="Lieu">
            <input name="location" maxLength={120} placeholder="Ex. Douala" className={inputCls} />
          </Field>
          <Field label="Catégorie">
            <select name="category" defaultValue="villas" className={inputCls}>
              {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Statut">
            <select name="status" defaultValue="" className={inputCls}>
              <option value="">—</option>
              <option value="Livré">Livré</option>
              <option value="En cours">En cours</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-400 disabled:opacity-60"
            >
              {busy ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
              {busy ? "Envoi en cours…" : "Publier la photo"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

const inputCls =
  "w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-gold-500";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-wider text-navy-600">{label}</span>
      {children}
    </label>
  );
}
