import Link from "next/link";
import { site } from "@/site.config";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex gap-5">
          <li>
            <Link href="/impressum" className="inline-block py-2 hover:text-fg">
              Impressum
            </Link>
          </li>
          <li>
            <Link href="/datenschutz" className="inline-block py-2 hover:text-fg">
              Datenschutz
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
