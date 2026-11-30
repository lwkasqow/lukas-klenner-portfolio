---
title: KI-gestützte Produktanlage für Shopify (Prototyp)
summary: Aus Stichpunkten entstehen Produkttexte auf Deutsch, Englisch und Französisch. Jede einzelne Aussage muss einen Beleg in den Ausgangsdaten haben, bevor das Produkt als Entwurf in Shopify landet. Rund 14 Cent und 30 Sekunden pro Produkt.
year: 2026
role: Konzept, Umsetzung in n8n, Shopify-Einrichtung und Test
# Einträge mit Kommas in Klammern brauchen Anführungszeichen, sonst trennt YAML dort.
stack:
  - "n8n (selbst gehostet, Docker)"
  - "Anthropic API (Claude Haiku 4.5 und Claude Sonnet 5)"
  - "Shopify Admin API (GraphQL, OAuth2)"
  - Google Sheets
  - JavaScript
tags: [n8n, Anthropic API, Shopify Admin API, GraphQL]
cover: /projekte/ki-produktanlage/workflow-pruefung.webp
coverAlt: Zweiter Teil des n8n-Workflows mit Korrektur, zweiter Prüfung, Geschäftsregeln und den Wegen zu Shopify oder zur manuellen Prüfung
order: 3
---

## Worum es geht

Ein Prototyp, den ich im September 2026 als Arbeitsprobe für eine Bewerbung gebaut habe. Die Aufgabe: Ein Shop für
hochwertige Lederwaren soll neue Produkte schneller anlegen. Bei solchen Produkten kaufen Kunden wegen Material und
Verarbeitung. Erfindet die KI „hochwertig verarbeitet“ oder „für Herren“, obwohl das nirgends in den Daten steht,
führt das zu Retouren. Schnell allein reicht also nicht, jede Aussage muss belegt sein.

## Was gebaut wurde

- **Eingang:** eine Tabelle mit einer Zeile pro Produkt (SKU, Name, Kategorie, Material, Farbe, Maße, Preis, Bild,
  Stichpunkte). Der Workflow verarbeitet nur Zeilen mit Status „neu“, damit kein Produkt doppelt angelegt wird.
- **Texte:** Claude Haiku 4.5 schreibt aus den Stichpunkten den deutschen Verkaufstext und die SEO-Felder und
  übersetzt beides ins Englische und Französische.
- **Faktenprüfung:** Claude Sonnet 5 zerlegt jeden Text in seine einzelnen Aussagen, 90 bis 110 pro Produkt über drei
  Sprachen. Zu jeder Aussage muss das Modell einen wörtlichen Beleg aus den Quelldaten zitieren. Ein Code-Knoten
  prüft danach, ob dieses Zitat dort wirklich vorkommt. Zusätzlich läuft eine feste Liste von Wertungswörtern wie
  „hochwertig“, „premium“, „robust“ oder „perfekt“ in allen drei Sprachen über die Texte. Ein Treffer ohne Beleg ist
  immer ein schwerer Befund.
- **Korrektur:** Beanstandete Stellen formuliert Sonnet um, der Rest bleibt wortgleich. Danach läuft die Prüfung ein
  zweites Mal.
- **Geschäftsregeln:** Ein Produkt geht immer an einen Menschen, wenn die Prüfung fehlschlägt, nach der Korrektur noch
  ein schwerer Befund übrig ist, der Preis bei 200 € oder mehr liegt oder die Kategorie neu ist.
- **Shopify:** Alle anderen Produkte legt der Workflow per `productSet` als Entwurf an, inklusive Bild mit Alt-Text,
  Variante, Preis und SKU. Die acht Übersetzungen pro Produkt (Titel, Beschreibung, Meta-Titel und
  Meta-Beschreibung für EN und FR) setzt er mit `translationsRegister`.
- **Review-Dashboard:** Produkte zur Freigabe zeigt eine schlichte Seite direkt aus n8n an. Die beanstandete Stelle
  ist dort gelb markiert, Freigeben und Ablehnen gehen mit einem Klick.

![Erster Teil des n8n-Workflows: Auslöser, Tabelle, Text auf Deutsch, Übersetzung, Zusammenführen und Qualitätsprüfung](/projekte/ki-produktanlage/workflow-texte.webp "Der erste Teil des Workflows in n8n: Tabelle lesen, deutschen Text schreiben, übersetzen, zur Faktenprüfung. Den zweiten Teil zeigt das Bild oben.")

![Review-Dashboard mit einem Produktentwurf, der manuell geprüft werden muss; die unbelegte Aussage ist im deutschen Text gelb markiert](/projekte/ki-produktanlage/dashboard.webp "Das Review-Dashboard: warum das Produkt zum Menschen geht, welche Aussage keinen Beleg hat, und die Stelle gelb im Text.")

## Entscheidungen

- **Die Prüfung belegt jede Aussage, statt Fehler zu suchen.** Die erste Version sollte das Modell selbst Fehler
  finden lassen. Sie fand 0 von 3 absichtlich eingebauten Fehlern, und die Ergebnisse schwankten von Lauf zu Lauf.
  Nach dem Umbau zerlegt das Modell den Text in Aussagen, muss jede belegen, und der Code kontrolliert die Belege.
  Seitdem findet die Prüfung 3 von 3 Fehlern, ohne korrekte Angaben fälschlich zu blockieren.
- **Kleines Modell schreibt, großes Modell prüft.** Texte aus Stichpunkten sind eine einfache Aufgabe, dafür reicht
  das günstigere Modell. Der Prüfer soll nicht schwächer sein als der Ersteller.
- **Korrigieren statt abbrechen.** In einem Testlauf mit vier Produkten hatten zunächst drei unbelegte Aussagen
  (75 %). Nach Korrekturschleife und zweiter Prüfung war es nur noch eines (25 %). Nur die beanstandeten Stellen
  werden umformuliert, der Rest bleibt wortgleich, damit keine neuen Fehler entstehen.
- **Im Zweifel zum Menschen.** Liefert die Prüfung kein Ergebnis, gilt sie als fehlgeschlagen, nicht als bestanden.
  Und auch geprüfte Produkte landen in Shopify nur als Entwurf, veröffentlichen muss ein Mensch.
- **Freigabe per Formular statt per Link.** Anfangs liefen Freigeben und Ablehnen über normale Links. Ein Browser hat
  einen solchen Link von sich aus im Voraus geladen und dadurch ein Produkt freigegeben, das niemand freigegeben
  hatte. Seitdem laufen beide Aktionen über POST-Formulare.
- **GraphQL statt REST.** Übersetzungen gibt es in Shopify nur über GraphQL. Eine Schnittstelle für alles ist
  einfacher als zwei.
- **Die Freigaberegeln gehören dem Fachbereich.** Preisgrenze und Kategorien habe ich im Prototyp selbst gesetzt,
  weil es meine Testdaten waren. In einem Unternehmen entscheiden das die Fachbereiche, nicht wer den Workflow baut.
- **Keine KI-Produktfotos.** Neue Ansichten aus einem Foto zu erzeugen, hieße, nicht sichtbare Details zu erfinden.
  Das wäre genau der Fehler, den die Textprüfung verhindern soll.

![Produktentwurf „Aktentasche Konrad“ in der Shopify-Verwaltung mit Beschreibung, unkenntlich gemachtem Foto und Tags, Status Entwurf, nirgendwo veröffentlicht](/projekte/ki-produktanlage/shopify-entwurf.webp "Das Ergebnis in Shopify: ein Entwurf mit Text, Bild und Tags, nirgendwo veröffentlicht. Veröffentlichen muss ein Mensch. Das Produktfoto ist hier unkenntlich gemacht.")

## Ergebnis

- Späterer Gesamtlauf mit sechs Produkten (mit Wortliste und Geschäftsregeln): Vier liefen vollständig automatisch
  bis zum Shopify-Entwurf durch. Die anderen zwei hielten die Geschäftsregeln zurück, nicht die Textprüfung: beide
  wegen einer neuen Kategorie, eines zusätzlich wegen der Preisgrenze.
- Kosten rund 0,16 $ (etwa 14 Cent) pro Produkt, abgelesen am API-Guthaben vor und nach dem Lauf.
- Laufzeit 2:47 Minuten für sechs Produkte, also etwa 28 Sekunden pro Produkt.
- Vor diesem Projekt hatte ich weder mit n8n noch mit der Shopify Admin API gearbeitet. Der Prototyp ist in wenigen
  Tagen entstanden.
- Bekannte Grenze: Findet das Dashboard den beanstandeten Wortlaut nicht wörtlich im Text, steht der Befund zwar in
  der Liste, ist aber nicht markiert.

## Arbeitsweise

Entwickelt mit Claude. Der KI-Assistent hat den Ablauf mit konzipiert und den JavaScript-Code der Code-Knoten, die
Prompts, das Dashboard und die GraphQL-Abfragen geschrieben. Den Aufbau in n8n, die Einrichtung von Shopify, alle
Tests und die Bewertung der Ergebnisse habe ich gemacht. Die Fehlererkennung habe ich mit absichtlich eingebauten
Fehlern gemessen, nicht nur ausprobiert.
