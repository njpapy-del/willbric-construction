import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { BackToTop } from "@/components/layout/BackToTop";
import { Loader } from "@/components/layout/Loader";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { PublicChrome } from "@/components/layout/PublicChrome";
import { PhotosProvider } from "@/components/photos/PhotosProvider";
import { getPhotoConfig } from "@/lib/photos/store";
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION, organizationJsonLd } from "@/lib/seo";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Construire l'excellence, bâtir l'avenir`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "BTP Cameroun",
    "construction Cameroun",
    "construction clé en main",
    "villa Douala",
    "génie civil Cameroun",
    "diaspora camerounaise construction",
    "promotion immobilière Cameroun",
    "Willbric Construction",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Construire l'excellence, bâtir l'avenir`,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Construire l'excellence, bâtir l'avenir`,
    description: DEFAULT_DESCRIPTION,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const photoConfig = await getPhotoConfig();
  return (
    <html lang="fr" className={`${poppins.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-navy-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <PhotosProvider config={photoConfig}>
          <PublicChrome>
            <Loader />
          </PublicChrome>
          <SmoothScrollProvider>
            <PublicChrome>
              <Navbar />
            </PublicChrome>
            <main className="flex-1">{children}</main>
            <PublicChrome>
              <Footer />
              <WhatsAppButton />
              <BackToTop />
            </PublicChrome>
          </SmoothScrollProvider>
        </PhotosProvider>
      </body>
    </html>
  );
}
