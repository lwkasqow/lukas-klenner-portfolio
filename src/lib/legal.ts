/**
 * Anschrift für Impressum und Datenschutz.
 *
 * Sie steht nicht im Code, sondern in der Umgebungsvariable IMPRESSUM_ANSCHRIFT (bei Vercel unter
 * Settings → Environment Variables, lokal in .env.local). Zeilen werden durch ";" getrennt:
 *   IMPRESSUM_ANSCHRIFT="Musterstraße 1; 12345 Musterstadt"
 * So landet die Adresse nicht im Git-Verlauf. Das Repo kann öffentlich werden, und bei einem späteren
 * Umzug oder Wechsel zu einer c/o-Adresse bleibt die alte Adresse nicht dauerhaft dort stehen.
 *
 * Ohne Anschrift darf die Seite nicht öffentlich gehen (§ 18 Abs. 1 MStV). Deshalb bricht der Build ab,
 * wenn Vercel für die Produktion baut (VERCEL_ENV=production) und die Anschrift fehlt. Lokal und in
 * Vorschau-Deployments erscheint stattdessen ein sichtbarer Platzhalter.
 */
export function getAddress(): string[] {
  const address = (process.env.IMPRESSUM_ANSCHRIFT ?? "")
    .split(";")
    .map((line) => line.trim())
    .filter(Boolean);
  if (address.length > 0) return address;

  if (process.env.VERCEL_ENV === "production") {
    throw new Error(
      "Impressum: Anschrift fehlt. Bitte die Umgebungsvariable IMPRESSUM_ANSCHRIFT in Vercel setzen.",
    );
  }
  return ["[Anschrift fehlt noch: Umgebungsvariable IMPRESSUM_ANSCHRIFT setzen]"];
}
