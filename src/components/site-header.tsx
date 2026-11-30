import Link from "next/link";
import { site } from "@/site.config";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-6">
      <Link href="/" className="-mx-1 px-1 py-2 font-semibold tracking-tight">
        {site.name}
      </Link>
      <nav aria-label="Hauptnavigation">
        <ul className="flex gap-4 text-sm text-muted sm:gap-5">
          <li>
            <Link href="/#projekte" className="inline-block py-2 hover:text-fg">
              Projekte
            </Link>
          </li>
          <li>
            <Link href="/#ueber-mich" className="inline-block py-2 hover:text-fg">
              Über mich
            </Link>
          </li>
          <li>
            <Link href="/#kontakt" className="inline-block py-2 hover:text-fg">
              Kontakt
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
