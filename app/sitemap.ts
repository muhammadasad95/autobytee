import type { MetadataRoute } from "next";
import { blogPath, blogPosts } from "@/data/blogPosts";
import { projects } from "@/data/projects";
import { servicePages, servicePath } from "@/data/servicePages";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/pricing`, priority: 0.9 },
    { url: `${site.url}/studio`, priority: 0.8 },
    { url: `${site.url}/contact`, priority: 0.5 },
    { url: `${site.url}/services`, priority: 0.9 },
    { url: `${site.url}/offers`, priority: 0.9 },
    { url: `${site.url}/tools/enterprise-readiness-checker`, priority: 0.9 },
    { url: `${site.url}/about`, priority: 0.7 },
    { url: `${site.url}/blog`, priority: 0.8 },
    ...blogPosts.map((post) => ({ url: `${site.url}${blogPath(post.slug)}`, lastModified: post.updated, priority: 0.8 })),
    ...servicePages.map((page) => ({ url: `${site.url}${servicePath(page.slug)}`, priority: 0.9 })),
    ...projects.map((project) => ({ url: `${site.url}/work/${project.slug}`, priority: 0.8 })),
    { url: `${site.url}/platform`, priority: 0.4 },
    { url: `${site.url}/privacy`, priority: 0.2 },
    { url: `${site.url}/terms`, priority: 0.2 },
    { url: `${site.url}/refund`, priority: 0.2 },
  ];
}
