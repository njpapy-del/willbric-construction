"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { SERVICES } from "@/data/services";

type Status = "idle" | "loading" | "success" | "error";

export function DevisForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error ?? "Une erreur est survenue.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-gold-500/30 bg-white p-12 text-center">
        <CheckCircle2 size={44} className="text-gold-600" />
        <h3 className="text-xl font-semibold text-navy-950">Votre demande a bien été envoyée</h3>
        <p className="max-w-md text-sm text-navy-700/75">
          Merci pour votre confiance. Un conseiller Willbric Construction reviendra vers vous sous 24h ouvrées
          avec une première estimation.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-gold-600 underline underline-offset-4"
        >
          Faire une nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-2xl border border-navy-900/8 bg-white p-8 sm:p-10">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <fieldset className="flex flex-col gap-5">
        <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-gold-600">
          Vos coordonnées
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nom complet" name="name" required placeholder="Votre nom" />
          <Field label="E-mail" name="email" type="email" required placeholder="vous@exemple.com" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Téléphone / WhatsApp" name="phone" required placeholder="+237 6XX XXX XXX" />
          <Field label="Pays de résidence" name="country" placeholder="Cameroun, Allemagne, France..." />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-5 border-t border-navy-900/8 pt-6">
        <legend className="mb-1 text-sm font-semibold uppercase tracking-wide text-gold-600">
          Votre projet
        </legend>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-navy-800">
            Type de projet <span className="text-gold-600">*</span>
          </span>
          <select
            name="projectType"
            required
            defaultValue=""
            className="rounded-lg border border-navy-900/15 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
          >
            <option value="" disabled>
              Sélectionnez un type de projet
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Localisation du projet" name="location" placeholder="Ville, pays" />
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-navy-800">Budget estimé</span>
            <select
              name="budget"
              defaultValue=""
              className="rounded-lg border border-navy-900/15 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
            >
              <option value="">Non défini</option>
              <option value="< 50M FCFA">Moins de 50M FCFA</option>
              <option value="50M - 150M FCFA">50M - 150M FCFA</option>
              <option value="150M - 500M FCFA">150M - 500M FCFA</option>
              <option value="> 500M FCFA">Plus de 500M FCFA</option>
            </select>
          </label>
        </div>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-navy-800">Délai souhaité</span>
          <select
            name="timeline"
            defaultValue=""
            className="rounded-lg border border-navy-900/15 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
          >
            <option value="">Non défini</option>
            <option value="Dès que possible">Dès que possible</option>
            <option value="Dans les 3 mois">Dans les 3 mois</option>
            <option value="Dans les 6 mois">Dans les 6 mois</option>
            <option value="Plus de 6 mois">Plus de 6 mois</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-navy-800">Détails complémentaires</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Superficie, nombre de pièces, contraintes particulières..."
            className="rounded-lg border border-navy-900/15 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
          />
        </label>
      </fieldset>

      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-red-600">
          <TriangleAlert size={16} /> {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 transition-colors duration-300 hover:bg-gold-400 disabled:opacity-60"
      >
        {status === "loading" && <Loader2 size={16} className="animate-spin" />}
        {status === "loading" ? "Envoi en cours..." : "Envoyer ma demande de devis"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-navy-800">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="rounded-lg border border-navy-900/15 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
      />
    </label>
  );
}
