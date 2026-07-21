import { NextResponse } from "next/server";

type DevisPayload = {
  name: string;
  email: string;
  phone: string;
  country: string;
  projectType: string;
  budget?: string;
  location?: string;
  timeline?: string;
  message?: string;
  company?: string; // honeypot
};

export async function POST(request: Request) {
  let body: DevisPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (body.company) {
    return NextResponse.json({ success: true });
  }

  const { name, email, phone, projectType } = body;

  if (!name?.trim() || !email?.trim() || !phone?.trim() || !projectType?.trim()) {
    return NextResponse.json({ error: "Merci de remplir tous les champs obligatoires." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }

  // TODO: brancher un service d'envoi d'e-mail (Resend, SendGrid, SMTP...) ou un CRM.
  console.info("[devis] Nouvelle demande de devis", { name, email, projectType });

  return NextResponse.json({ success: true });
}
