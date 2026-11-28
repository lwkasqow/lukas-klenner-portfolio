import { site } from "@/site.config";

/**
 * Anschrift für Impressum und Datenschutz.
 *
 * Ohne Anschrift darf die Seite nicht öffentlich gehen (§ 18 Abs. 1 MStV). Deshalb bricht der Build ab,
 * wenn Vercel für die Produktion baut (VERCEL_ENV=production) und die Anschrift fehlt. Lokal und in
 * Vorschau-Deployments erscheint stattdessen ein sichtbarer Platzhalter.
 */
export function getAddress(): string[] {
  const address = site.legal.address;
  if (address.length > 0) return address;

  if (process.env.VERCEL_ENV === "production") {
    throw new Error(
      "Impressum: Anschrift fehlt. Bitte site.legal.address in src/site.config.ts eintragen.",
    );
  }
  return ["[Anschrift fehlt noch: c/o-Adresse in src/site.config.ts eintragen]"];
}
