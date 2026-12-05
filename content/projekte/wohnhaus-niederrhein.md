---
title: Wohnhaus Niederrhein (Demo)
summary: Aktionsseiten für einen erfundenen Möbelhändler. Die Redaktion stellt sie im Payload CMS aus fertigen Blöcken zusammen; dazu eine Migration aus WordPress und ein eigener Server mit Coolify.
year: 2026
role: Konzept, Umsetzung mit Claude Code und Deployment
stack: [Next.js, TypeScript, Tailwind CSS, Payload CMS, PostgreSQL, Docker, Coolify]
live: https://wohnhaus-demo.lukas-klenner.de
repo: https://github.com/lwkasqow/artdesign-demo
cover: /projekte/wohnhaus-niederrhein/cover.webp
coverAlt: Aktionsseite „Winter-Sale“ mit Überschrift, Aktionszeitraum und gezeichnetem Sofa
order: 1
---

## Worum es geht

Eine Arbeitsprobe für eine Bewerbung, umgesetzt mit Claude Code. Ein erfundener Möbelhändler mit drei Filialen am
Niederrhein braucht Aktionsseiten, die die Redaktion ohne Entwickler anlegt: Angebote auswählen, Zeitraum festlegen,
veröffentlichen. Firma, Produkte und Preise sind ausgedacht, deshalb ist die Seite für Suchmaschinen gesperrt.

## Was gebaut wurde

- **Aktionsseiten aus fünf Blöcken** (Hero, Angebotsraster, Countdown, Filialfinder, FAQ), mit Entwürfen und
  Live-Vorschau im CMS. Beendete Aktionen bleiben erreichbar, zeigen einen Hinweis und verschwinden aus der Sitemap.
- **Migration aus WordPress:** Ein Skript holt Beiträge, Bilder und interne Links über die REST-API, wandelt sie in das
  Format von Payload um und erzeugt für jede alte Adresse eine 301-Weiterleitung.
- **Technische SEO:** Metadaten und Vorschaubilder pro Seite, strukturierte Daten für Produkte mit Angeboten, Filialen,
  FAQ und Artikel, dazu Sitemap und robots.txt.
- **Eigener Server:** Docker-Image, PostgreSQL und HTTPS über Coolify. Jeder Push auf `main` löst ein neues Deployment aus.

![Raster mit acht Möbelangeboten, jeweils mit Rabatt, Aktionspreis und durchgestrichenem Normalpreis](/projekte/wohnhaus-niederrhein/angebote.webp "Das Angebotsraster: Preise, Rabatte und Kategorien kommen aus dem CMS.")

## Entscheidungen

- **Aktionsseite ohne Seiten-Cache.** Zuerst kam die Aktionsseite per ISR aus dem Cache. Nach einer Pause bekommt
  der erste Besucher dabei noch die alte Fassung: Eine gerade beendete Aktion erschien als laufend, mit Preisen in den
  strukturierten Daten und ohne noindex. Jetzt wird die Seite bei jedem Aufruf neu gerendert. Das kostet Zeit bis zum
  ersten Byte, 0,26 s statt 0,12–0,15 s (Median aus 20 Abrufen von außen); Lighthouse mobil bleibt bei Performance 99,
  der LCP steigt von 1,9 auf 2,0 s. Lieber 0,13 s langsamer als falsche Preise und ein falscher Status.
- **Migrationen statt automatischem Schema-Abgleich in Produktion.** Lokal passt Payload die Datenbank selbst an.
  Auf dem Server laufen beim Start nur Migrationen. Vorher wurde lokal geprüft, dass sie dasselbe Schema anlegen.
- **Servergröße gemessen statt geschätzt.** Der Build bricht mit 2 GB Arbeitsspeicher ab und läuft mit 3 GB durch.
  Weil Coolify direkt auf dem Server baut, während alles andere weiterläuft, wurden es 8 GB.

![Seite „Filialen und Öffnungszeiten“ mit Suchfeld für PLZ oder Ort und drei Filialkarten](/projekte/wohnhaus-niederrhein/filialen.webp "Der Filialfinder sucht nach PLZ oder Ort und kann den eigenen Standort verwenden.")

## Ergebnis

Lighthouse mobil (PageSpeed Insights, 28.11.2026): 99–100 bei Performance, 100 bei Barrierefreiheit und Best Practices
auf allen gemessenen Seiten. SEO 100 auf Aktionsseite und Filialen, gemessen mit kurz freigeschalteter Indexierung. Im
Normalbetrieb ist die Demo auf noindex gestellt, weil Firma und Adressen erfunden sind. Die Aktionsseite liefert im
Rich-Results-Test von Google 18 gültige Elemente.

Erneute Messung der Aktionsseite mit PageSpeed Insights am 01.12.2026, ebenfalls mit kurz freigeschalteter
Indexierung: mobil 98 / 100 / 100 / 100, Computer 100 / 100 / 100 / 100 (Leistung, Barrierefreiheit, Best Practices,
SEO).

![PageSpeed Insights für die Aktionsseite der Demo, Ansicht „Mobil“, Bericht vom 01.12.2026: Leistung 98, Barrierefreiheit 100, Best Practices 100, SEO 100](/projekte/wohnhaus-niederrhein/pagespeed-mobil.webp "PageSpeed Insights, Ansicht „Mobil“, 01.12.2026.")

![PageSpeed Insights für die Aktionsseite der Demo, Ansicht „Computer“, Bericht vom 01.12.2026: Leistung, Barrierefreiheit, Best Practices und SEO jeweils 100](/projekte/wohnhaus-niederrhein/pagespeed-desktop.webp "PageSpeed Insights, Ansicht „Computer“, derselbe Bericht.")

## Arbeitsweise

Entstanden mit Claude Code. Claude Code schrieb den gesamten Code; Umfang, Prioritäten und Entscheidungen lagen bei
mir, ebenso alle Konten und Zugangsdaten.

Geprüft wurde zuerst von Hand: Typprüfung, Linter, Weiterleitungen per `curl`, Lighthouse und ein Probelauf von
Migration und Datenimport gegen eine leere Datenbank. Das reichte nicht. Am 04.12.2026 fand eine unabhängige blinde
Prüfung durch einen frischen KI-Agenten ohne Vorwissen drei Dinge, die diese Prüfungen übersehen hatten: Angebote
unveröffentlichter Aktionen waren über die API öffentlich lesbar, die Aktionsseite war veraltet, und es fehlten Tests.

Behoben ist das mit 42 Unit-, 3 Integrations- und 27 E2E-Tests. Eine GitHub-CI prüft bei jedem Push Lint, Typen,
Unit- und Integrationstests. Befunde und Behebung stehen in
[docs/pruefung.md](https://github.com/lwkasqow/artdesign-demo/blob/main/docs/pruefung.md).

## Links

- Live-Demo: [wohnhaus-demo.lukas-klenner.de](https://wohnhaus-demo.lukas-klenner.de)
- Code und README: [github.com/lwkasqow/artdesign-demo](https://github.com/lwkasqow/artdesign-demo)
