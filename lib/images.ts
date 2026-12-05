import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Returns `src` if that file exists under /public, otherwise `fallback`.
 * Lets pages reference generated images before they are added, without broken images.
 * Evaluated at build time for static pages.
 */
export function publicImage(src: string, fallback?: string): string | undefined {
  return existsSync(path.join(process.cwd(), "public", src)) ? src : fallback;
}

// Original site photos used until the generated service images exist.
const serviceFallbacks = [
  "/images/digital.png",
  "/images/consulting.png",
  "/images/classroom.png",
  "/images/consulting.png",
  "/images/digital.png",
  "/images/global.png",
];

/** Services with each image resolved to an existing file. */
export function withServiceImages<T extends { image: string }>(items: readonly T[]): T[] {
  return items.map((s, i) => ({
    ...s,
    image: publicImage(s.image, serviceFallbacks[i % serviceFallbacks.length]) as string,
  }));
}
