# Aufgabe: Projektseite „lukas-klenner.de“ als Entwurf anlegen

> Briefing für Claude Code. Zuerst einen Plan vorlegen und kurz erklären. Umsetzen erst nach meiner Freigabe.

## Ziel

Im Portfolio eine vierte Projektseite über dieses Portfolio selbst anlegen, als Entwurf. Veröffentlicht wird nichts.

## Rahmen

- Nur eine neue Datei: `content/projekte/portfolio.md`. Keine anderen Dateien ändern.
- `draft: true`, damit die Seite nur lokal mit `npm run dev` erscheint.
- Nichts committen, nichts pushen.
- Aufbau wie die anderen Projektseiten: „Worum es geht“, „Was gebaut wurde“, „Entscheidungen“, „Ergebnis“,
  „Arbeitsweise“, „Links“. Felder im Kopf wie in der README beschrieben.
- Ich-Form, sachlich und kurz, Anrede „Sie“. „Programmiert“ oder „entwickelt“ nur mit dem Zusatz „mit Claude Code“.
- Nur die Fakten unten verwenden, nichts dazuerfinden. Kein Titelbild; die Karte zeigt dann eine Textfläche.

## Kopf der Datei

- Titel: lukas-klenner.de (dieses Portfolio)
- Jahr: 2026
- Rolle: Konzept, Umsetzung mit Claude Code und Betrieb
- Technik: Next.js, TypeScript, Tailwind CSS, Vercel, sharp
- Stichworte auf der Karte: Next.js, statischer Export, Vercel
- Live: https://lukas-klenner.de
- Code: https://github.com/lwkasqow/lukas-klenner-portfolio
- Reihenfolge: 4

## Fakten

- Statische Website mit Next.js 16 (statischer Export), TypeScript und Tailwind CSS 4, ohne eigenen Server.
- Jedes Projekt ist eine Markdown-Datei. Der Build prüft Pflichtfelder und Bildpfade und bricht bei Fehlern mit
  Datei und Feld ab.
- Bilder werden vorab mit sharp als WebP in zwei Größen erzeugt; der Browser wählt die passende Größe.
- Hosting kostenlos bei Vercel (Hobby). Das DNS bleibt bei Namecheap: ein A-Record und ein CNAME. `www` leitet mit
  308 auf die Hauptdomain um, HTTPS richtet Vercel automatisch ein.
- Vercel statt Cloudflare Pages, weil Cloudflare für die Hauptdomain einen Umzug der Nameserver verlangt hätte.
- Die Anschrift im Impressum steht nur als Umgebungsvariable bei Vercel, nicht im Repository. Fehlt sie, bricht
  der Produktions-Build ab.
- Keine Cookies, kein Tracking; die Schrift wird von der eigenen Domain geladen.
- Lighthouse mobil 99–100 in allen vier Kategorien auf allen Seiten (gemessen am 01.12.2026).
- Umgesetzt mit Claude Code zwischen dem 28.11. und 01.12.2026. Nebenaufgaben liefen in parallelen
  Claude-Sitzungen: Repositories veröffentlichen, Screenshots aus n8n, Lighthouse-Fixes auf redleafreviews.

## Prüfungen, in dieser Reihenfolge

1. **Gegenprobe:** Die Datei einmal ohne das Feld `summary` bauen (`npm run build`). Erwartet: Der Build bricht
   ab und nennt Datei und Feld. Danach das Feld ergänzen.
2. `npm run lint`, `npm run typecheck` und `npm run build` laufen ohne Fehler.
3. `npm run dev` starten und Startseite und `/projekte/portfolio` zeigen.
4. **Lighthouse mobil:** Für die Messung `draft` lokal kurz auf `false` setzen, `npm run build`, dann den Export
   auf Port 3001 ausliefern (`npm start -- -l 3001`; Port 3000 belegt der Entwicklungsserver aus Schritt 3) und
   `npx lighthouse http://localhost:3001/projekte/portfolio --quiet --chrome-flags="--headless=new"`.
   Ziel: mindestens 95 in allen vier Kategorien. Danach wieder `draft: true`.
5. Alle Server beenden, die du gestartet hast. Der Ordner `out/` darf liegen bleiben; er ist von Git ausgeschlossen.

## Fertig, wenn

- `content/projekte/portfolio.md` existiert und alle Prüfungen bestanden sind,
- die Lighthouse-Werte genannt sind,
- `git status` nur diese eine neue Datei zeigt.

Danach die Datei auf meine Ansage wieder löschen, bis `git status` sauber ist.
