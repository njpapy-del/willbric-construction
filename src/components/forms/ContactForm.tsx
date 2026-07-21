"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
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
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-gold-500/30 bg-white p-10 text-center">
        <CheckCircle2 size={40} className="text-gold-600" />
        <h3 className="text-lg font-semibold text-navy-950">Message envoyé avec succès</h3>
        <p className="text-sm text-navy-700/75">
          Merci de nous avoir contactés. Notre équipe vous répondra sous 24h ouvrées.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-gold-600 underline underline-offset-4"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-2xl border border-navy-900/8 bg-white p-8 sm:p-10">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom complet" name="name" required placeholder="Votre nom" />
        <Field label="E-mail" name="email" type="email" required placeholder="vous@exemple.com" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Téléphone" name="phone" placeholder="+237 6XX XXX XXX" />
        <Field label="Sujet" name="subject" required placeholder="Objet de votre message" />
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-navy-800">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Décrivez votre projet ou votre demande..."
          className="rounded-lg border border-navy-900/15 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
        />
      </label>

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
        {status === "loading" ? "Envoi en cours..." : "Envoyer le message"}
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
