// Persönliche Angaben und Texte der Startseite an einer Stelle.
// Projekte stehen nicht hier, sondern als Markdown-Dateien in content/projekte/.
// Anrede auf der ganzen Seite: Sie.

export const site = {
  name: "Lukas Klenner",
  url: "https://lukas-klenner.de",
  role: "AI Orchestrator · Web & Automatisierung",
  /** Kurzform für strukturierte Daten (jobTitle). */
  jobTitle: "AI Orchestrator",
  metaTitle: "Lukas Klenner – AI Orchestrator für Websites und Automatisierung",
  description:
    "Portfolio von Lukas Klenner, AI Orchestrator: Websites und Automatisierungen, umgesetzt mit Claude Code, mit Fokus auf technische SEO und messbare Qualität.",

  hero: {
    title: "Ich bringe Websites und Automatisierungen mit KI vom Konzept bis in den Live-Betrieb.",
    text: "Den Code schreibt Claude Code. Ich lege Ziel und Umfang fest, treffe die Entscheidungen und prüfe jedes Ergebnis mit Messungen und Tests.",
  },

  about: [
    "Ich bin Lukas, komme vom Niederrhein und bringe Websites und Automatisierungen mit KI vom Konzept bis in den Live-Betrieb.",
    "Ich bin kein Programmierer im klassischen Sinn, sondern arbeite als AI Orchestrator. Den Code schreibt Claude Code, ich selbst schreibe und lese keinen. Meine Arbeit ist alles darum herum: Ich zerlege ein Vorhaben in klare Aufgaben, lege Umfang und Abnahmekriterien fest, treffe die Entscheidungen und prüfe jedes Ergebnis über Messungen und Tests, etwa mit Lighthouse, mit Weiterleitungstests oder mit absichtlich eingebauten Fehlern. Fertig ist etwas erst, wenn es nachweisbar funktioniert.",
    "Mein Fundament ist eine Ausbildung zum Informationstechnischen Assistenten mit Fachhochschulreife am Berufskolleg für Technik in Moers, inklusive Praktikum bei der COCUS AG. Danach habe ich Wirtschaftsinformatik an der Fontys in Venlo und International Business Administration an der Hochschule Rhein-Waal studiert. Beide Studiengänge habe ich nicht abgeschlossen. Für mich war es sinnvoller, direkt praktische Erfahrung zu sammeln, statt lange nur die Theorie dahinter zu lernen.",
    "Seit Januar 2026 betreibe ich mit redleafreviews.com eine eigene WordPress-Seite im Live-Betrieb. Dort liegt alles bei mir, von PHP-Shortcodes und einem eigenen Plugin über einen Cloudflare Worker bis zu technischer SEO und strukturierten Daten, umgesetzt mit Claude Code. Next.js und Payload CMS habe ich mir für das Projekt „Wohnhaus Niederrhein“ erarbeitet.",
    "Deutsch ist meine Muttersprache, Englisch spreche ich fließend.",
  ],

  // „Womit ich arbeite“: zwei Gruppen. Zeilen mit `label` erscheinen als „Label: Text“.
  stack: [
    {
      title: "Was ich selbst bediene",
      rows: [
        { label: "KI", text: "Claude Code, Claude, Anthropic API (Modellwahl, Prompts, Kosten)" },
        { label: "Automatisierung", text: "n8n (Workflows selbst aufgebaut), Shopify Admin" },
        { label: "Inhalte & Betrieb", text: "WordPress mit ACF, WPCode und Rank Math, Coolify, Cloudflare, GitHub" },
        {
          label: "SEO-Daten",
          labelNote: "per MCP an Claude angebunden",
          text: "DataForSEO für Keywords, Rankings, Backlinks und Sichtbarkeit in KI-Suchen, Google Search Console, Google Analytics",
        },
        { label: "Prüfung", text: "Lighthouse und PageSpeed Insights, Rich-Results-Test, VPN-Tests je Region" },
      ],
    },
    {
      title: "Technik in meinen Projekten",
      note: "umgesetzt mit Claude Code",
      rows: [
        { text: "Next.js, React, TypeScript, Tailwind CSS, Payload CMS, PostgreSQL, Docker" },
        { text: "PHP, eigene WordPress-Plugins und Shortcodes, Cloudflare Workers" },
        { text: "REST- und GraphQL-APIs (u. a. Shopify Admin API), strukturierte Daten (Schema.org)" },
      ],
    },
  ] as { title: string; note?: string; rows: { label?: string; labelNote?: string; text: string }[] }[],

  contact: {
    location: "Ich wohne in der Nähe von Kamp-Lintfort und arbeite gern vor Ort.",
    github: "https://github.com/lwkasqow",
    cv: "auf Anfrage per E-Mail",
  },

  // Angaben für Impressum und Datenschutz. Die Anschrift steht bewusst nicht hier, sondern in der
  // Umgebungsvariable IMPRESSUM_ANSCHRIFT (siehe src/lib/legal.ts).
  legal: {
    email: "kontakt@lukas-klenner.de",
  },
};
