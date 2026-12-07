import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...projects.map((project) => ({ url: `${site.url}/work/${project.slug}`, priority: 0.8 })),
    { url: `${site.url}/privacy`, priority: 0.2 },
    { url: `${site.url}/terms`, priority: 0.2 },
  ];
}
