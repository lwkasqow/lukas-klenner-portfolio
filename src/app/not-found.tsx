import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false },
};

// Wird beim Export zu out/404.html; Vercel liefert sie für unbekannte Adressen aus.
export default function NotFound() {
  return (
    <div className="pt-16">
      <p className="text-sm font-medium tracking-wide text-accent uppercase">Fehler 404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Diese Seite gibt es nicht.</h1>
      <p className="mt-4 text-muted">Vielleicht ein Tippfehler in der Adresse oder ein alter Link.</p>
      <Link href="/" className="mt-8 inline-block py-2 text-accent underline underline-offset-4">
        Zur Startseite
      </Link>
    </div>
  );
}
