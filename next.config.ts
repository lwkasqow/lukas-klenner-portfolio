import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statischer Export: `next build` schreibt fertige HTML-, CSS- und JS-Dateien nach `out/`.
  // Es läuft kein Server; jeder Hoster für statische Dateien kann die Seite ausliefern.
  output: "export",

  // Die Bildoptimierung von Next.js braucht einen Server. Die Bilder werden stattdessen vorab
  // mit `npm run bild` verkleinert (siehe scripts/bild.mjs), deshalb ist sie hier aus.
  images: { unoptimized: true },

  // Tailwind CSS 4 läuft als Loader in Turbopack (so legt create-next-app 16.4 das Projekt an).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
