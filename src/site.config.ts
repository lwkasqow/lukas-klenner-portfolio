// Persönliche Angaben und Texte der Startseite an einer Stelle.
// Projekte stehen nicht hier, sondern als Markdown-Dateien in content/projekte/.

export const site = {
  name: "Lukas Klenner",
  url: "https://lukas-klenner.de",
  role: "Fullstack-Entwickler",
  description:
    "Portfolio von Lukas Klenner, Fullstack-Entwickler für Websites mit Next.js, TypeScript und Payload CMS.",

  hero: {
    title: "Ich baue schnelle Websites, die sich leicht pflegen lassen.",
    text: "Mit Next.js, TypeScript und Payload CMS, vom Datenmodell über die Oberfläche bis zum Deployment.",
  },

  // ENTWURF: bitte in eigenen Worten anpassen.
  about: [
    "Ich entwickle Websites und Web-Anwendungen mit Next.js und TypeScript. Am liebsten arbeite ich an der ganzen Strecke: Inhalte im CMS so aufbauen, dass eine Redaktion ohne Hilfe zurechtkommt, Seiten bauen, die auch mobil schnell laden, und alles so deployen, dass ein Push genügt.",
    "Dabei nutze ich KI-Werkzeuge wie Claude Code. Die Entscheidungen und die Prüfung der Ergebnisse bleiben bei mir: Nichts gilt als fertig, bevor es gemessen oder getestet ist.",
  ],

  // ENTWURF: nur aufführen, was du im Gespräch erklären kannst.
  stack: [
    { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { group: "Backend & Inhalte", items: ["Payload CMS", "Node.js", "PostgreSQL", "REST-APIs", "WordPress-Migration"] },
    { group: "Betrieb", items: ["Docker", "Coolify", "Linux-Server", "Git & GitHub"] },
    { group: "Qualität", items: ["Lighthouse", "Technische SEO", "Strukturierte Daten", "Barrierefreiheit"] },
  ],

  // Angaben für Impressum und Datenschutz.
  legal: {
    email: "kontakt@lukas-klenner.de",
    // Anschrift über den Impressum-Service, eine Zeile pro Eintrag, z. B.
    // ["c/o Beispiel-Service GmbH", "Musterstraße 1", "12345 Musterstadt"].
    // Solange die Liste leer ist, bricht das Deployment für die Produktion ab (siehe src/lib/legal.ts).
    address: [] as string[],
  },
};
