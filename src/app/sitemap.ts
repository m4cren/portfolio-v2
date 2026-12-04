import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/expertise", "/sauli", "/projects", "/experience/bloo-pop", ...projects.map(project => `/projects/${project.slug}`)].map(path => ({ url: new URL(path, site.url).href }));
}
