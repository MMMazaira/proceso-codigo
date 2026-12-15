import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { servicePages } from "@/content/service-pages";
import { posts } from "@/content/blog";

// Páginas publicadas. Las redirigidas (next.config.ts) no se incluyen.
const pages = [
  "",
  "/administracion",
  "/consultoria",
  "/formacion",
  "/contacto",
  "/equipo",
  "/servicios",
  "/proyectos",
  "/como-trabajamos",
  "/blog",
  "/herramientas/qr-resenas",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...pages, ...servicePages.map((p) => `/${p.slug}`), ...posts.map((p) => `/blog/${p.slug}`)];
  return [...new Set(routes)].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : ["/administracion", "/consultoria", "/formacion"].includes(path) ? 0.9 : 0.8,
  }));
}
