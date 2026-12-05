import type { MetadataRoute } from "next";
import { allVisibleCourses, topics, visibleTechnologies } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/corporate-training",
    "/courses",
    "/training",
    "/contact",
    "/enquire",
    ...visibleTechnologies().map((t) => `/training/${t.slug}`),
    ...topics.map((t) => `/topics/${t.slug}`),
    ...allVisibleCourses().map((c) => `/courses/${c.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
