import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/projects";
import { site } from "@/site.config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const projects = getProjects();

  // Strukturierte Daten: sagt Suchmaschinen, dass die Seite eine Person beschreibt.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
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

        <h3 className="mt-12 text-lg font-semibold tracking-tight">Womit ich arbeite</h3>
        <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {site.stack.map(({ group, items }) => (
            <div key={group}>
              <dt className="text-sm text-muted">{group}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
