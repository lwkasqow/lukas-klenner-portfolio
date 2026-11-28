import { IMAGE_HEIGHT, IMAGE_SIZES, IMAGE_WIDTH, srcSet } from "@/lib/images";

type Props = {
  src: string;
  alt: string;
  /** Für das erste sichtbare Bild einer Seite: sofort und bevorzugt laden (wichtig für LCP). */
  priority?: boolean;
  className?: string;
};

export function ProjectImage({ src, alt, priority = false, className = "" }: Props) {
  return (
    // Bewusst <img> statt next/image: Im statischen Export gibt es keine Bildoptimierung zur Laufzeit.
    // Die Größen erzeugt scripts/bild.mjs vorab, srcset wählt die passende Datei.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet(src)}
      sizes={IMAGE_SIZES}
      width={IMAGE_WIDTH}
      height={IMAGE_HEIGHT}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`aspect-[16/10] w-full rounded-lg border border-line bg-surface object-cover ${className}`}
    />
  );
}
