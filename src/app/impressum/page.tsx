import type { Metadata } from "next";
import { getAddress } from "@/lib/legal";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <div className="prose pt-10">
      <h1 className="text-3xl font-semibold tracking-tight">Impressum</h1>

      <h2>Angaben gemäß § 18 Abs. 1 MStV</h2>
      <p>
        {site.name}
        {getAddress().map((line) => (
          <span key={line}>
            <br />
            {line}
          </span>
        ))}
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${site.legal.email}`}>{site.legal.email}</a>
      </p>
    </div>
  );
}
