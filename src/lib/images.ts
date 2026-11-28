// Projektbilder liegen als WebP in zwei Breiten unter public/projekte/<slug>/:
//   name.webp      1440 × 900 Pixel
//   name-960.webp   960 × 600 Pixel
// Beide erzeugt `npm run bild` (scripts/bild.mjs). Der Browser wählt über srcset die passende Datei.
// 960 px reichen für typische Handys (etwa 412 px breit bei Pixeldichte 1,75 bis 2), sie laden nur die
// kleine Datei. Bei 720 px hätte ein solches Handy knapp darüber gelegen und die große geladen.

export const IMAGE_WIDTH = 1440;
export const IMAGE_HEIGHT = 900;
const SMALL_WIDTH = 960;

/** Breite, in der Bilder höchstens angezeigt werden: Inhaltsspalte 720 px, darunter volle Breite. */
export const IMAGE_SIZES = "(min-width: 768px) 720px, 100vw";

/** Pfad der kleinen Variante: /projekte/x/cover.webp → /projekte/x/cover-960.webp */
export function smallVariant(src: string): string {
  return src.replace(/\.webp$/, `-${SMALL_WIDTH}.webp`);
}

export function srcSet(src: string): string {
  return `${smallVariant(src)} ${SMALL_WIDTH}w, ${src} ${IMAGE_WIDTH}w`;
}

/** Nur eigene WebP-Bilder unter /projekte/ haben die kleine Variante. */
export function isProjectImage(src: string): boolean {
  return src.startsWith("/projekte/") && src.endsWith(".webp");
}
