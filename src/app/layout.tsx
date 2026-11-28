import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/site.config";
import "./globals.css";

// next/font lädt die Schrift beim Build herunter und liefert sie von der eigenen Domain aus.
// Besucher:innen stellen also keine Verbindung zu Google her.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – ${site.role}`,
    template: `%s – ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={geist.variable}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:rounded focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="inhalt" className="mx-auto w-full max-w-3xl flex-1 px-6">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
