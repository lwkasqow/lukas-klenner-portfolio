import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { site } from "@/site.config";

// Wird beim Build zu out/sitemap.xml. Sie listet nur die Inhaltsseiten; Impressum und Datenschutz
// sind über den Footer erreichbar, sollen aber nicht aktiv in Suchmaschinen beworben werden.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...getProjects().map((project) => ({ url: `${site.url}/projekte/${project.slug}` })),
  ];
}
