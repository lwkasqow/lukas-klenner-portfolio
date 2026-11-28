import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectImage } from "./project-image";

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    // Die ganze Karte ist klickbar: Der Link im Titel spannt per ::after über die Karte.
    // So gibt es nur einen Link pro Projekt, und Screenreader lesen nur den Titel als Linktext.
    <article className="group relative">
      <ProjectImage
        src={project.cover}
        alt={project.coverAlt}
        priority={priority}
        className="transition group-hover:border-accent"
      />
      <div className="mt-5">
        <p className="text-sm text-muted">
          {project.year} · {project.stack.slice(0, 4).join(" · ")}
        </p>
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
