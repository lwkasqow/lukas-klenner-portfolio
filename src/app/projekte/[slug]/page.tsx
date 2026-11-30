import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ProjectImage } from "@/components/project-image";
import { IMAGE_HEIGHT, IMAGE_WIDTH } from "@/lib/images";
import { getProject, getProjects } from "@/lib/projects";

// Beim Build entsteht für jede Markdown-Datei eine HTML-Seite. Andere Adressen gibt es nicht (→ 404).
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projekte/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projekte/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projekte/${project.slug}`,
      // Ohne Titelbild greift das allgemeine Vorschaubild (src/app/opengraph-image.png).
      images: project.cover
        ? [{ url: project.cover.src, width: IMAGE_WIDTH, height: IMAGE_HEIGHT, alt: project.cover.alt }]
        : ["/opengraph-image.png"],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projekte/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <article className="pt-6">
      <Link href="/#projekte" className="inline-block py-2 text-sm text-muted hover:text-fg">
        ← Alle Projekte
      </Link>

      <h1 className="mt-6 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg text-muted text-pretty">{project.summary}</p>

      <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
        <Fact label="Jahr">{project.year}</Fact>
        {project.role && <Fact label="Rolle">{project.role}</Fact>}
        <Fact label="Technik">{project.stack.join(", ")}</Fact>
      </dl>

      {(project.live || project.repo) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              className="rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-bg hover:bg-accent-strong"
            >
              Live ansehen ↗
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              className="rounded-md border border-line px-4 py-2.5 text-sm font-medium hover:border-fg"
            >
              Code auf GitHub ↗
            </a>
          )}
        </div>
      )}
      {project.live && project.liveNote && <p className="mt-3 text-sm text-muted">{project.liveNote}</p>}

      {project.cover && (
        <ProjectImage src={project.cover.src} alt={project.cover.alt} priority className="mt-10" />
      )}

      {/* Das HTML stammt aus der eigenen Markdown-Datei im Repo, nicht von Besucher:innen. */}
      <div className="prose mt-10" dangerouslySetInnerHTML={{ __html: project.html }} />
    </article>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
