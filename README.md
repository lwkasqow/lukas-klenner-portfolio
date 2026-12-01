# lukas-klenner.de

Mein persönliches Portfolio: eine statische Website, auf der ich Projekte für Bewerbungen zeige.

**Live:** https://lukas-klenner.de

## Inhalt

- [Technik und warum](#technik-und-warum)
- [Lokal starten](#lokal-starten)
- [Neues Projekt hinzufügen](#neues-projekt-hinzufügen)
- [Persönliche Angaben ändern](#persönliche-angaben-ändern)
- [Projektstruktur](#projektstruktur)
- [Hosting und Domain](#hosting-und-domain)
- [Impressum und Datenschutz](#impressum-und-datenschutz)
- [Messwerte](#messwerte)

## Technik und warum

| Baustein | Warum |
|---|---|
| **Next.js 16** mit statischem Export (`output: "export"`) | `next build` erzeugt fertige HTML-Dateien. Es läuft kein Server, die Seite kann kostenlos gehostet werden und ist schnell. |
| **TypeScript**, **Tailwind CSS 4** | Typprüfung beim Build; Styling direkt im Markup, im Export landet nur das genutzte CSS. |
| **Projekte als Markdown** (`marked`, `yaml`) | Ein neues Projekt ist eine Datei plus Bilder. Kein CMS nötig, Änderungen sind im Git-Verlauf nachvollziehbar. |
| **Bilder vorab verkleinert** (`sharp`) | Der statische Export hat keine Bildoptimierung zur Laufzeit. `npm run bild` erzeugt WebP in zwei Größen, der Browser wählt per `srcset`. |
| **Vercel (Hobby, kostenlos)** | Die Domain-Einträge bleiben bei Namecheap, nur zwei Einträge kommen dazu. HTTPS und `www`-Umleitung stellt Vercel ein. Jeder Push auf `main` geht automatisch live. |

Bewusst nicht dabei: Kontaktformular (bräuchte einen Server oder Drittdienst), Tracking, Cookies, externe Schriften.
Die Schrift (Geist) lädt `next/font` beim Build herunter und liefert sie von der eigenen Domain aus.

## Lokal starten

Voraussetzung: Node.js 20.9 oder neuer.

```bash
npm ci
npm run dev          # Entwicklung mit Live-Neuladen: http://localhost:3000
```

Optional für die Anschrift im Impressum (sonst steht dort lokal ein Platzhalter): eine Datei `.env.local` mit
`IMPRESSUM_ANSCHRIFT="Straße 1; 12345 Ort"`. Sie ist über `.gitignore` vom Repo ausgeschlossen.

| Befehl | Was er tut |
|---|---|
| `npm run dev` | Entwicklungsserver. Zeigt auch Projekte mit `draft: true`. |
| `npm run build` | Statischer Export nach `out/`. Bricht ab, wenn in einem Projekt ein Feld oder Bild fehlt. |
| `npm start` | Liefert `out/` lokal aus, so wie später Vercel (vorher `npm run build`). |
| `npm run bild -- <datei> <projekt>/<name>` | Screenshot in die zwei WebP-Größen umwandeln, siehe unten. |
| `npm run lint` / `npm run typecheck` | ESLint und TypeScript-Prüfung. |

## Neues Projekt hinzufügen

Ein Projekt besteht aus **einer Markdown-Datei** in `content/projekte/` und **Bildern** in `public/projekte/<projekt>/`.
Der Dateiname ist die Adresse: `content/projekte/mein-projekt.md` wird zu `/projekte/mein-projekt`.

### 1. Screenshots machen

Projektbilder haben das Format 16:10. Am einfachsten mit Chrome im Format 1440 × 900 (PowerShell):

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --window-size=1440,900 --screenshot="$PWD\startseite.png" https://example.com
```

Andere Formate gehen auch, sie werden oben ausgerichtet auf 16:10 zugeschnitten.

### 2. Bilder umwandeln

```bash
npm run bild -- startseite.png mein-projekt/cover
npm run bild -- detail.png mein-projekt/detail
```

Das erzeugt `public/projekte/mein-projekt/cover.webp` (1440 × 900) und `cover-960.webp` (960 × 600), ebenso für `detail`.
Die Original-PNGs gehören nicht ins Repo.

### 3. Markdown-Datei anlegen

`content/projekte/mein-projekt.md`:

```markdown
---
title: Mein Projekt
summary: Ein bis zwei Sätze, worum es geht. Erscheint auf der Startseite und als Beschreibung für Suchmaschinen.
year: 2027
role: Konzept, Umsetzung mit Claude Code und Deployment
stack: [Next.js, TypeScript, Payload CMS]
tags: [Next.js, Payload CMS]
live: https://mein-projekt.lukas-klenner.de
repo: https://github.com/lwkasqow/mein-projekt
cover: /projekte/mein-projekt/cover.webp
coverAlt: Startseite von Mein Projekt mit …
order: 4
draft: true
---

## Worum es geht

Fließtext in Markdown: **fett**, Listen, Links, `Code`.

![Was auf dem Bild zu sehen ist](/projekte/mein-projekt/detail.webp "Bildunterschrift (optional)")
```

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `title` | ja | Projektname, Überschrift der Detailseite |
| `summary` | ja | Kurzbeschreibung für Startseite und Suchmaschinen |
| `year` | ja | Jahr als Zahl (`2026`) oder Text mit Jahreszahl (`seit 2026`) |
| `stack` | ja | Liste der Technologien für die Detailseite. Einträge mit Komma in Klammern in Anführungszeichen setzen |
| `tags` | nein | Stichworte auf der Projektkarte; ohne Angabe die ersten vier aus `stack` |
| `role` | nein | Deine Rolle im Projekt |
| `live`, `repo` | nein | Links (nur `https://`); ohne Angabe entfällt der Knopf |
| `liveNote` | nein | Kurzer Hinweis unter dem Live-Knopf |
| `cover`, `coverAlt` | nein | Titelbild und dessen Beschreibung für Screenreader. Ohne Bild zeigt die Karte eine Textfläche mit dem Titel |
| `order` | nein | Reihenfolge auf der Startseite, kleinste Zahl zuerst (Standard 100) |
| `draft` | nein | `true` = nur lokal mit `npm run dev` sichtbar |

Gliederung der Projektseiten: „Worum es geht“, „Was gebaut wurde“, „Entscheidungen“, „Ergebnis“, „Arbeitsweise“,
„Links“. Anrede auf der ganzen Seite: Sie. Den Code schreibt Claude Code; Formulierungen wie „entwickelt“ nur mit
diesem Zusammenhang.

Ein Bild allein in einer Zeile wird zur Abbildung mit Bildunterschrift (Text in Anführungszeichen).
Bilder laden erst, wenn sie ins Bild scrollen.

### 4. Prüfen und veröffentlichen

1. `npm run dev` und die Seite ansehen.
2. `draft: true` entfernen.
3. `npm run build`: Fehlt ein Pflichtfeld oder ein Bild, nennt der Fehler Datei und Feld.
4. Commit und Push auf `main`. Vercel baut und veröffentlicht in etwa einer Minute.

## Persönliche Angaben ändern

Alles außer den Projekten steht in [`src/site.config.ts`](src/site.config.ts): Name, Rolle, Meta-Titel und
-Beschreibung, Texte der Startseite, „Womit ich arbeite“, Kontakt und E-Mail-Adresse für Impressum und Datenschutz. Einzige Ausnahme ist die Anschrift, siehe
[Impressum und Datenschutz](#impressum-und-datenschutz).

## Projektstruktur

```text
content/projekte/          Ein Projekt = eine Markdown-Datei
public/projekte/<projekt>/ Bilder der Projekte (WebP, von npm run bild erzeugt)
scripts/bild.mjs           Screenshot → zwei WebP-Größen im Format 16:10
docs/                      Beispiel-Briefing, mit dem Claude Code eine Aufgabe übergeben wird
src/
├── site.config.ts         Persönliche Angaben und Texte der Startseite
├── app/
│   ├── layout.tsx         Grundgerüst: Schrift, Kopf, Fuß, Metadaten
│   ├── page.tsx           Startseite: Einstieg, Projekte, Über mich, Womit ich arbeite, Kontakt
│   ├── projekte/[slug]/   Detailseite, wird für jede Markdown-Datei einmal erzeugt
│   ├── impressum/         Impressum
│   ├── datenschutz/       Datenschutzerklärung
│   ├── not-found.tsx      Seite für unbekannte Adressen (404)
│   ├── sitemap.ts         sitemap.xml
│   ├── robots.ts          robots.txt
│   ├── icon.svg           Favicon
│   ├── opengraph-image.*  Vorschaubild, wenn der Link geteilt wird
│   └── globals.css        Farben (hell/dunkel), Tailwind, Stil für Fließtext
├── components/            Kopf, Fuß, Projektkarte, Projektbild
└── lib/
    ├── projects.ts        Liest und prüft die Markdown-Dateien, wandelt sie in HTML um
    ├── images.ts          Bildgrößen und srcset an einer Stelle
    └── legal.ts           Anschrift fürs Impressum aus IMPRESSUM_ANSCHRIFT, verhindert Livegang ohne Anschrift
```

`AGENTS.md` legt `create-next-app` an. Die Datei weist KI-Assistenten wie Claude Code auf die zur installierten
Next.js-Version passende Dokumentation in `node_modules/next/dist/docs/` hin.

## Hosting und Domain

**Vercel** (kostenloser Hobby-Plan) baut die Seite aus diesem Repo und liefert `out/` aus. Das DNS bleibt bei
**Namecheap**. Dort gibt es für die Website genau zwei Einträge; alle anderen (zum Beispiel `wohnhaus-demo` und
`coolify`) bleiben unverändert:

| Typ | Host | Wert |
|---|---|---|
| A | `@` | IP-Adresse aus Vercel → Project → Settings → Domains |
| CNAME | `www` | Ziel aus derselben Vercel-Ansicht |

In Vercel ist `lukas-klenner.de` die Hauptdomain, `www.lukas-klenner.de` leitet dauerhaft (308) dorthin um.
Das HTTPS-Zertifikat (Let's Encrypt) holt und erneuert Vercel selbst.

Warum Vercel und nicht Cloudflare Pages: Cloudflare Pages verlangt für die Hauptdomain ohne `www`, dass die
Nameserver zu Cloudflare umziehen. Dann müssten alle Einträge dort neu angelegt werden, auch die für den Server.
Vercel kommt mit zwei zusätzlichen Einträgen bei Namecheap aus.

**E-Mail:** `kontakt@lukas-klenner.de` ist eine kostenlose Weiterleitung von Namecheap (Domain → Advanced DNS →
Mail Settings → Email Forwarding). Sie funktioniert nur, solange das DNS bei Namecheap liegt.

**Hinweis für Windows:** `next build` legt unter Windows einige interne Prefetch-Dateien (`__next.*.txt`) in
Unterordnern statt unter dem erwarteten Namen ab (Fehler in Next.js 16.4: Backslash im Pfad). Bei `npm start` stehen
deshalb harmlose 404-Meldungen in der Browser-Konsole. Vercel baut unter Linux, dort tritt das nicht auf.

## Impressum und Datenschutz

- **Impressum** nach § 18 Abs. 1 MStV: Name, Anschrift und E-Mail.
- **Die Anschrift steht nicht im Repo**, sondern in der Vercel-Umgebungsvariable `IMPRESSUM_ANSCHRIFT`
  (Project → Settings → Environment Variables, Umgebung „Production“), Zeilen durch `;` getrennt, zum Beispiel
  `Musterstraße 1; 12345 Musterstadt`. So bleibt sie aus dem Git-Verlauf, auch wenn das Repo öffentlich ist.
  Nach einer Änderung in Vercel unter Deployments das letzte Deployment mit „Redeploy“ neu bauen.
- Fehlt die Variable, bricht der Produktions-Build auf Vercel ab (`src/lib/legal.ts`). Lokal und in
  Vorschau-Deployments erscheint ein Platzhalter.
- **Datenschutzerklärung** beschreibt nur, was die Seite wirklich tut: Auslieferung über Vercel und E-Mail über die
  Weiterleitung. Wer etwas ergänzt, das Daten verarbeitet (Formular, Analyse, eingebettete Videos, externe
  Schriften, ein anderer Hoster), muss `src/app/datenschutz/page.tsx` mit anpassen.

## Messwerte

Lighthouse 13, mobil (simuliertes langsames 4G), gegen die Live-Seite https://lukas-klenner.de, 01.12.2026:

| Seite | Performance | Barrierefreiheit | Best Practices | SEO | LCP |
|---|---|---|---|---|---|
| Startseite | 100 | 100 | 100 | 100 | 1,9 s |
| Wohnhaus Niederrhein | 99 | 100 | 100 | 100 | 0,8 s |
| KI-Produktanlage | 100 | 100 | 100 | 100 | 0,8 s |
| redleafreviews.com | 99 | 100 | 100 | 100 | 0,8 s |
| Impressum | 100 | 100 | 100 | 100 | 0,8 s |
| Datenschutz | 100 | 100 | 100 | 100 | 0,8 s |

Performance schwankt zwischen Läufen um 1 bis 3 Punkte.

Keine Fehler in der Browser-Konsole, kein Layout-Springen (CLS 0).
