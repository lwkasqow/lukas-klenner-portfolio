---
title: redleafreviews.com
summary: Eigene WordPress-Seite im Live-Betrieb. Ein Cloudflare Worker liefert jeder kanadischen Provinz die Inhalte aus, die dort erlaubt sind. Toplisten und Rechner kommen aus eigenen Shortcodes und Datenfeldern. Ein eigenes Plugin lässt einen KI-Assistenten Entwürfe anlegen, veröffentlichen kann nur ich.
year: seit 2026
role: Konzept, Umsetzung mit Claude Code, technische SEO und Betrieb
stack: [WordPress, PHP, ACF, WPCode, Rank Math, Cloudflare Workers, JavaScript]
tags: [WordPress, PHP, Cloudflare Workers, technische SEO]
live: https://redleafreviews.com
liveNote: Die Seite richtet sich an Erwachsene in Kanada. Von Deutschland aus sehen Sie die allgemeine kanadische Fassung.
# Auf allen Bildern sind Casino- und Betreibernamen unscharf gemacht (keine Werbung für einzelne Anbieter).
cover: /projekte/redleafreviews/rechner.webp
coverAlt: Auszahlungsrechner von redleafreviews.com mit Auswahl von Casino, Zahlungsart und Zeitpunkt und den Schritten vom Antrag bis zur Auszahlung; Casino-Name unkenntlich gemacht
order: 3
---

## Worum es geht

redleafreviews.com ist meine eigene englischsprachige Vergleichsseite für Online-Casinos in Kanada. Sie läuft seit
Januar 2026. Das Thema ist streng reguliert, und jede Provinz hat eigene Regeln. In Ontario und Alberta dürfen zum
Beispiel nur dort registrierte Anbieter beworben werden, und Bonuswerbung ist stark eingeschränkt. Die Technik muss
das automatisch durchsetzen, ohne dass ich jede Seite dreimal pflege.

Den Markt habe ich mir bewusst ausgesucht. Casino-Vergleiche gehören zu den härtesten Nischen im
Affiliate-Marketing, mit starker Konkurrenz, strengen Regeln und Provinzen, die jeweils anders regulieren. Genau
solche Aufgaben reizen mich.

## Was gebaut wurde

- **Geo-Weiche mit Cloudflare Workers.** Der Worker erkennt die Provinz und entfernt aus dem HTML alle Blöcke, die
  für diese Provinz nicht freigegeben sind. Ontario und Alberta haben eigene Whitelists: Nur freigegebene Seiten sind
  erreichbar, alles andere wird umgeleitet, und auch das Menü wird je Provinz bereinigt. Lässt sich die Provinz nicht
  erkennen, sperrt der Worker im Zweifel. Partner-Links führen je Provinz und Seite auf das passende Angebot.
- **Eine Seite für alle Märkte.** Jede Seite gibt es nur einmal. Inhalte für einzelne Provinzen sind im HTML
  markiert, und den Rest erledigt der Worker. Suchmaschinen und Besucher außerhalb Kanadas sehen die allgemeine
  Fassung.
- **Eigene Shortcodes statt statischem HTML.** Toplisten, Sticky-Navigation, eine schwebende Aktionsleiste und ein
  Auszahlungsrechner lesen ihre Daten aus ACF-Feldern. Eine Änderung an einem Anbieter erscheint dadurch auf allen
  Seiten gleichzeitig. Die Felder für Alberta haben bewusst keinen Rückfall auf andere Provinzen, damit nie ein
  falscher Wert angezeigt wird.
- **Plugin für KI-gestützte Redaktion.** Ein eigenes WordPress-Plugin gibt einem KI-Assistenten über die Abilities API
  und einen MCP-Adapter genau definierte Rechte: lesen, Entwürfe anlegen, Überarbeitungs-Kopien bearbeiten.
  Veröffentlichen und Löschen sind gesperrt. Übernommen wird nur von mir, mit Diff, Sicherung und „Rückgängig“.
- **Technische SEO.** Strukturierte Daten über Rank Math, Arbeit an Core Web Vitals und DOM-Größe.
- **Recherche und Monitoring mit Daten.** DataForSEO, Search Console und Google Analytics sind per MCP an Claude
  angebunden. Jede Recherche für neue Inhalte startet dort, nicht beim Bauchgefühl, und die Entwicklung der Seite
  verfolge ich fast täglich.
- **Belegbare Angaben.** Lizenzen und Auszahlungsbedingungen der Anbieter prüfe ich gegen deren eigene Bedingungen
  und die offiziellen Register. Was sich nicht belegen lässt, steht nicht auf der Seite.
- **Datenseite.** Für einen vierteljährlichen Bericht zu Auszahlungsbedingungen habe ich die Bedingungen von
  19 Anbietern einzeln geprüft und als Tabelle sowie als CSV unter CC BY 4.0 veröffentlicht.

![Vergleichstabelle mit Spalten für Lizenz, Bearbeitungszeit, Wochenenden, Überweisungsdauer, Mindestbetrag, Limits und Quelle; darüber die Sprungnavigation](/projekte/redleafreviews/tabelle.webp "Die Vergleichstabelle kommt aus ACF-Feldern, die Sprungnavigation darüber aus einem eigenen Shortcode. Casino- und Betreibernamen sind hier unkenntlich gemacht.")

## Entscheidungen

- **Gesperrte Inhalte serverseitig entfernen.** Was in einer Provinz nicht erlaubt ist, entfernt der Worker, bevor
  die Seite ausgeliefert wird. Es steht also nicht nur unsichtbar im Quelltext, sondern kommt beim Besucher gar nicht
  erst an.
- **Im Zweifel sperren.** Ein Besucher ohne erkennbare Provinz sieht keine provinzspezifischen Inhalte. Ein verpasstes
  Angebot ist weniger schlimm als ein Regelverstoß.
- **Die KI schreibt, aber veröffentlicht nicht.** Sie arbeitet nur auf Kopien, die letzte Kontrolle liegt bei mir.
  Das ist langsamer, verhindert aber Fehler auf Live-Seiten, die bei einem Thema mit Geld und Recht teuer werden.
- **Offenlegen statt verschweigen.** Die Seite finanziert sich über Provisionen der Anbieter. Das steht oben auf der
  Seite, nicht im Kleingedruckten. Jede Angabe zu Lizenz oder Auszahlung verlinkt auf die Quelle und trägt das Datum
  der letzten Prüfung.

![Seitenkopf von redleafreviews.com mit Menü, Überschrift und dem Hinweis auf Provisionen direkt darunter; Casino-Namen unkenntlich gemacht](/projekte/redleafreviews/seitenkopf.webp "Der Hinweis auf Provisionen steht direkt unter der Überschrift, nicht im Kleingedruckten. Casino-Namen sind hier unkenntlich gemacht.")

## Ergebnis

Die Seite läuft stabil im Live-Betrieb. Neue Provinzregeln oder Anbieter pflege ich an einer Stelle im Worker oder in
den Datenfeldern statt auf jeder Seite. Die Seite ist noch jung, Reichweite baut sie gerade erst auf. Hier geht es um
die Technik dahinter.

PageSpeed Insights, Desktop, Startseite (01.12.2026): Leistung 100, Barrierefreiheit 97, Best Practices 100, SEO 100.
Mobil liegen die Werte niedriger, vor allem bei der Leistung.

![PageSpeed Insights für redleafreviews.com, Ansicht „Computer“, Bericht vom 01.12.2026: Leistung 100, Barrierefreiheit 97, Best Practices 100, SEO 100](/projekte/redleafreviews/pagespeed-desktop.webp "PageSpeed Insights am 01.12.2026, Ansicht „Computer“. Die Leistung schwankt je nach Lauf zwischen 97 und 100.")

## Arbeitsweise

Den Code für Worker, Plugin und Shortcodes hat Claude geschrieben. Konzept, Regeln, Entscheidungen und jede Übernahme
auf die Live-Seite liegen bei mir. Für Geo-Prüfungen schalte ich ein VPN auf die jeweilige Provinz und lasse Claude
die Seiten scannen.

## Links

- Website: [redleafreviews.com](https://redleafreviews.com)

Die Seite richtet sich an Erwachsene in Kanada. Von Deutschland aus sehen Sie die allgemeine kanadische Fassung.
