import type { Metadata } from "next";
import { isAdmin } from "@/lib/photos/auth";
import { readPhotoConfigFresh } from "@/lib/photos/store";
import { AdminDashboard } from "./AdminDashboard";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Administration des photos",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isAdmin())) return <LoginForm />;
  const config = await readPhotoConfigFresh();
  return <AdminDashboard initialConfig={config} />;
}
