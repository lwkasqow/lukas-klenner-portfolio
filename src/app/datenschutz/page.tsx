import type { Metadata } from "next";
import { getAddress } from "@/lib/legal";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Datenschutz",
  alternates: { canonical: "/datenschutz" },
};

// Beschreibt nur, was diese Seite tatsächlich tut. Wer Tracking, Formulare, eingebettete Inhalte
// oder einen anderen Hoster ergänzt, muss diesen Text mit anpassen.
export default function DatenschutzPage() {
  return (
    <div className="prose pt-10">
      <h1 className="text-3xl font-semibold tracking-tight">Datenschutzerklärung</h1>

      <h2>Kurz gesagt</h2>
      <p>
        Diese Website besteht aus fertigen Dateien (HTML, CSS, Bilder) ohne eigene Datenbank. Die Seite setzt keine
        Cookies, nutzt kein Tracking und keine Analysewerkzeuge und lädt keine Inhalte von fremden Servern. Auch
        die Schrift wird von dieser Domain geladen. Personenbezogene Daten fallen nur an, wenn dein Browser die
        Seite abruft (Hosting) und wenn du mir eine E-Mail schreibst.
      </p>

      <h2>Verantwortlicher</h2>
      <p>
        {site.name}
        {getAddress().map((line) => (
          <span key={line}>
            <br />
            {line}
          </span>
        ))}
        <br />
        E-Mail: <a href={`mailto:${site.legal.email}`}>{site.legal.email}</a>
      </p>

      <h2>Hosting bei Vercel</h2>
      <p>
        Die Seite wird von Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, ausgeliefert. Beim Aufruf
        verarbeitet Vercel technisch notwendige Zugriffsdaten: deine IP-Adresse und daraus abgeleitete ungefähre
        Ortsangaben (Stadt, Land), Datum und Uhrzeit, die aufgerufene Adresse sowie Angaben zu Browser und
        Betriebssystem. Vercel nutzt diese Daten, um die Seite auszuliefern, den Dienst zu betreiben und Angriffe
        zu erkennen und abzuwehren.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt darin, die Seite sicher
        und zuverlässig auszuliefern, ohne einen eigenen Server zu betreiben. Ich selbst werte die Zugriffsdaten
        nicht aus.
      </p>
      <p>
        Vercel verarbeitet diese Daten nach seiner eigenen{" "}
        <a href="https://vercel.com/legal/privacy-notice">Datenschutzerklärung</a>. Eine feste Speicherdauer nennt
        Vercel dort nicht, sondern speichert Daten nach eigener Angabe nur so lange, wie es für gesetzliche und
        vertragliche Pflichten nötig ist. Weil Vercel in den USA sitzt, werden die Daten in die USA übermittelt.
        Grundlage dafür ist der Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework
        (Art. 45 DSGVO), nach dem Vercel zertifiziert ist.
      </p>

      <h2>E-Mail</h2>
      <p>
        Wenn du mir eine E-Mail schreibst, verarbeite ich deine Adresse und den Inhalt der Nachricht, um sie zu
        beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um ein mögliches Arbeits- oder
        Vertragsverhältnis geht, sonst Art. 6 Abs. 1 lit. f DSGVO (Beantwortung deiner Anfrage).
      </p>
      <p>
        Die Adresse {site.legal.email} ist eine Weiterleitung: Deine E-Mail läuft über den Weiterleitungsdienst
        meines Domain-Anbieters Namecheap, Inc. (USA) in mein persönliches Postfach bei einem E-Mail-Anbieter. Ich
        lösche E-Mails, sobald die Sache erledigt ist und keine gesetzliche Aufbewahrungspflicht besteht.
      </p>

      <h2>Links auf andere Websites</h2>
      <p>
        Die Seite verlinkt auf meine Projekte und auf mein Profil bei GitHub. Erst wenn du einen Link anklickst,
        ruft dein Browser die andere Seite auf. Dort gilt deren Datenschutzerklärung.
      </p>

      <h2>Deine Rechte</h2>
      <p>Du hast mir gegenüber das Recht auf</p>
      <ul>
        <li>Auskunft über die gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>
          Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, aus Gründen, die sich aus
          deiner besonderen Situation ergeben (Art. 21 DSGVO).
        </li>
      </ul>
      <p>
        Dafür genügt eine E-Mail an die oben genannte Adresse. Außerdem kannst du dich bei einer
        Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel bei der Behörde deines Wohnorts.
      </p>
      <p>Eine automatisierte Entscheidungsfindung oder Profilbildung findet nicht statt.</p>

      <p className="text-sm text-muted">Stand: November 2026</p>
    </div>
  );
}
