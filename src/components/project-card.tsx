import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectImage } from "./project-image";

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    // Die ganze Karte ist klickbar: Der Link im Titel spannt per ::after über die Karte.
    // So gibt es nur einen Link pro Projekt, und Screenreader lesen nur den Titel als Linktext.
    <article className="group relative">
      {project.cover ? (
        <ProjectImage
          src={project.cover.src}
          alt={project.cover.alt}
          priority={priority}
          className="transition group-hover:border-accent"
        />
      ) : (
        // Ohne Screenshot: eine ruhige Textfläche im selben Format, damit die Liste einheitlich bleibt.
        // aria-hidden, weil der Titel darunter ohnehin vorgelesen wird.
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full items-end rounded-lg border border-line bg-surface p-6 transition group-hover:border-accent sm:p-10"
        >
          <span className="text-2xl leading-tight font-semibold tracking-tight text-balance text-accent sm:text-4xl">
            {project.title}
          </span>
        </div>
      )}
      <div className="mt-5">
        <p className="text-sm text-muted">{[project.year, ...project.tags].join(" · ")}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">
          <Link
            href={`/projekte/${project.slug}`}
            className="after:absolute after:inset-0 group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{project.summary}</p>
      </div>
    </article>
  );
}
