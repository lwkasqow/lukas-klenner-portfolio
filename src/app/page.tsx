import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/projects";
import { site } from "@/site.config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const linkClass = "text-accent underline underline-offset-4 hover:text-accent-strong";

export default function HomePage() {
  const projects = getProjects();

  // Strukturierte Daten: sagt Suchmaschinen, dass die Seite eine Person beschreibt.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.jobTitle,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-10 pb-16 sm:pt-16 sm:pb-20">
        <p className="text-sm font-medium tracking-wide text-accent uppercase">{site.role}</p>
        <h1 className="mt-3 text-[2rem] leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
          {site.hero.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">{site.hero.text}</p>
      </section>

      <section id="projekte" aria-labelledby="projekte-titel" className="scroll-mt-6">
        <h2 id="projekte-titel" className="text-2xl font-semibold tracking-tight">
          Projekte
        </h2>
        <div className="mt-8 grid gap-14">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </section>

      <section id="ueber-mich" aria-labelledby="ueber-mich-titel" className="mt-24 scroll-mt-6">
        <h2 id="ueber-mich-titel" className="text-2xl font-semibold tracking-tight">
          Über mich
        </h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-pretty">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h3 className="mt-14 text-lg font-semibold tracking-tight">Womit ich arbeite</h3>
        <div className="mt-6 grid gap-10">
          {site.stack.map((group) => (
            <div key={group.title}>
              <h4 className="font-medium">
                {group.title}
                {group.note && <span className="font-normal text-muted"> ({group.note})</span>}
              </h4>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {group.rows.map((row) => (
                  <li key={row.text} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                    {row.label && (
                      <span className="text-sm text-muted sm:text-base">
                        {row.label}
                        {row.labelNote && <span className="block text-xs leading-snug">({row.labelNote})</span>}
                      </span>
                    )}
                    <span className={row.label ? undefined : "sm:col-span-2"}>{row.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="kontakt" aria-labelledby="kontakt-titel" className="mt-24 scroll-mt-6">
        <h2 id="kontakt-titel" className="text-2xl font-semibold tracking-tight">
          Kontakt
        </h2>
        <div className="mt-5 space-y-2 text-lg leading-relaxed">
          <p>
            Am schnellsten erreichen Sie mich per E-Mail:{" "}
            <a href={`mailto:${site.legal.email}`} className={linkClass}>
              {site.legal.email}
            </a>
          </p>
          <p>{site.contact.location}</p>
        </div>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-muted sm:text-base">GitHub</dt>
            <dd>
              <a href={site.contact.github} className={linkClass}>
                {site.contact.github.replace("https://", "")}
              </a>
            </dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-muted sm:text-base">Lebenslauf</dt>
            <dd>{site.contact.cv}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
