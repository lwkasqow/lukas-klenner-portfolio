import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";
import { parse as parseYaml } from "yaml";
import { IMAGE_HEIGHT, IMAGE_SIZES, IMAGE_WIDTH, isProjectImage, smallVariant, srcSet } from "./images";

// Jedes Projekt ist eine Markdown-Datei in content/projekte/. Der Dateiname ist die Adresse:
// content/projekte/wohnhaus-niederrhein.md → /projekte/wohnhaus-niederrhein
// Gelesen wird nur beim Build; im Browser kommt fertiges HTML an.

const PROJECTS_DIR = path.join(process.cwd(), "content", "projekte");
const PUBLIC_DIR = path.join(process.cwd(), "public");

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Als Text, damit auch „seit 2026“ geht. */
  year: string;
  role?: string;
  stack: string[];
  /** Stichworte auf der Projektkarte; ohne Angabe die ersten vier Einträge aus `stack`. */
  tags: string[];
  live?: string;
  /** Kurzer Hinweis unter dem Live-Link, z. B. für wen die Seite gedacht ist. */
  liveNote?: string;
  repo?: string;
  /** Titelbild ist optional. Ohne Bild zeigt die Karte eine schlichte Textfläche. */
  cover?: { src: string; alt: string };
  order: number;
  draft: boolean;
  html: string;
};

export function getProjects(): Project[] {
  const files = fs.readdirSync(PROJECTS_DIR).filter((file) => file.endsWith(".md"));
  const projects = files.map((file) => readProject(file.replace(/\.md$/, "")));

  // Entwürfe (draft: true) erscheinen nur lokal mit `npm run dev`, nicht in der fertigen Seite.
  const visible = projects.filter((p) => !p.draft || process.env.NODE_ENV === "development");

  return visible.sort((a, b) => a.order - b.order || yearNumber(b) - yearNumber(a));
}

/** „seit 2026“ → 2026, für die Sortierung bei gleicher Reihenfolge. */
function yearNumber(project: Project): number {
  return Number(project.year.match(/\d{4}/)?.[0] ?? 0);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

function readProject(slug: string): Project {
  const file = path.join(PROJECTS_DIR, `${slug}.md`);
  const source = fs.readFileSync(file, "utf8");

  // Frontmatter = der YAML-Block zwischen den beiden "---" am Dateianfang.
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${slug}.md: Der Kopf mit --- … --- fehlt.`);

  const data = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;
  const field = new FieldReader(slug, data);

  const stack = field.stringList("stack");
  const coverSrc = field.optionalString("cover");

  const project: Project = {
    slug,
    title: field.string("title"),
    summary: field.string("summary"),
    year: field.year("year"),
    role: field.optionalString("role"),
    stack,
    tags: field.optionalStringList("tags") ?? stack.slice(0, 4),
    live: field.optionalUrl("live"),
    liveNote: field.optionalString("liveNote"),
    repo: field.optionalUrl("repo"),
    // Mit Titelbild ist der Alternativtext Pflicht (Barrierefreiheit).
    cover: coverSrc ? { src: coverSrc, alt: field.string("coverAlt") } : undefined,
    order: field.optionalNumber("order") ?? 100,
    draft: data.draft === true,
    html: markdown.parse(match[2]) as string,
  };

  if (project.cover) assertImageExists(slug, project.cover.src);
  for (const src of imageSources(match[2])) assertImageExists(slug, src);

  return project;
}

/** Liest Felder aus dem Frontmatter und meldet fehlende oder falsche Angaben mit Dateiname. */
class FieldReader {
  constructor(
    private slug: string,
    private data: Record<string, unknown>,
  ) {}

  private fail(key: string, expected: string): never {
    throw new Error(`${this.slug}.md: Feld "${key}" fehlt oder ist kein(e) ${expected}.`);
  }

  string(key: string): string {
    const value = this.data[key];
    if (typeof value !== "string" || value.trim() === "") this.fail(key, "Text");
    return value.trim();
  }

  optionalString(key: string): string | undefined {
    return this.data[key] == null || this.data[key] === "" ? undefined : this.string(key);
  }

  number(key: string): number {
    const value = this.data[key];
    if (typeof value !== "number") this.fail(key, "Zahl");
    return value;
  }

  optionalNumber(key: string): number | undefined {
    return this.data[key] == null ? undefined : this.number(key);
  }

  /** Jahr als Zahl (2026) oder Text („seit 2026“); muss eine vierstellige Jahreszahl enthalten. */
  year(key: string): string {
    const value = this.data[key];
    const text = typeof value === "number" ? String(value) : typeof value === "string" ? value.trim() : "";
    if (!/\d{4}/.test(text)) this.fail(key, "Jahreszahl");
    return text;
  }

  stringList(key: string): string[] {
    const value = this.data[key];
    if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) this.fail(key, "Liste");
    return value;
  }

  optionalStringList(key: string): string[] | undefined {
    return this.data[key] == null ? undefined : this.stringList(key);
  }

  optionalUrl(key: string): string | undefined {
    const value = this.optionalString(key);
    if (value !== undefined && !/^https:\/\//.test(value)) this.fail(key, "https-Adresse");
    return value;
  }
}

/** Tippfehler in Bildpfaden sollen den Build abbrechen, nicht erst live als kaputtes Bild auffallen. */
function assertImageExists(slug: string, src: string) {
  if (!src.startsWith("/")) return; // externe Bilder werden nicht geprüft
  const variants = isProjectImage(src) ? [src, smallVariant(src)] : [src];
  for (const variant of variants) {
    if (!fs.existsSync(path.join(PUBLIC_DIR, variant))) {
      throw new Error(`${slug}.md: Bild ${variant} fehlt in public/. Erzeugen mit: npm run bild`);
    }
  }
}

function imageSources(body: string): string[] {
  return [...body.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map((m) => m[1]);
}

// Markdown → HTML. Bilder bekommen feste Maße (kein Springen beim Laden), Lazy Loading und srcset.
// Ein Bild allein in einem Absatz wird zur <figure>; der Titel in Anführungszeichen wird zur Bildunterschrift:
// ![Alternativtext](/projekte/x/bild.webp "Bildunterschrift")
const markdown = new Marked({
  renderer: {
    paragraph({ tokens }) {
      if (tokens.length === 1 && tokens[0].type === "image") {
        const image = tokens[0] as Tokens.Image;
        const caption = image.title ? `<figcaption>${escapeHtml(image.title)}</figcaption>` : "";
        return `<figure>${imageTag(image)}${caption}</figure>\n`;
      }
      return false; // alle anderen Absätze wie gewohnt
    },
    image(token) {
      return imageTag(token);
    },
  },
});

function imageTag({ href, text }: Tokens.Image): string {
  const attrs = [`src="${escapeHtml(href)}"`, `alt="${escapeHtml(text)}"`, `loading="lazy"`, `decoding="async"`];
  if (isProjectImage(href)) {
    attrs.push(
      `srcset="${srcSet(href)}"`,
      `sizes="${IMAGE_SIZES}"`,
      `width="${IMAGE_WIDTH}"`,
      `height="${IMAGE_HEIGHT}"`,
    );
  }
  return `<img ${attrs.join(" ")}>`;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
