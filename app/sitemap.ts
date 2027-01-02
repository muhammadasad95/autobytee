import type { MetadataRoute } from "next";
import { blogPath, blogPosts } from "@/data/blogPosts";
import { projects } from "@/data/projects";
import { servicePages, servicePath } from "@/data/servicePages";
import { site } from "@/data/site";
import { allPages, pagePath } from "@/data/sitePages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: "2026-12-28", priority: 1 },
    { url: `${site.url}/pricing`, lastModified: "2026-12-28", priority: 0.9 },
    { url: `${site.url}/studio`, lastModified: "2026-12-26", priority: 0.8 },
    { url: `${site.url}/contact`, lastModified: "2026-12-27", priority: 0.5 },
    { url: `${site.url}/services`, lastModified: "2026-12-17", priority: 0.9 },
    { url: `${site.url}/offers`, lastModified: "2026-12-13", priority: 0.9 },
    { url: `${site.url}/tools/enterprise-readiness-checker`, lastModified: "2026-12-17", priority: 0.9 },
    { url: `${site.url}/about`, lastModified: "2026-12-13", priority: 0.7 },
    { url: `${site.url}/blog`, lastModified: "2026-12-13", priority: 0.8 },
    ...blogPosts.map((post) => ({ url: `${site.url}${blogPath(post.slug)}`, lastModified: post.updated, priority: 0.8 })),
    ...servicePages.map((page) => ({ url: `${site.url}${servicePath(page.slug)}`, lastModified: "2026-12-17", priority: 0.9 })),
    ...projects.map((project) => ({ url: `${site.url}/work/${project.slug}`, lastModified: "2026-12-08", priority: 0.8 })),
    { url: `${site.url}/clothing`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/real-estate`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/restaurants`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/clinics`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/retail-shops`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/salons-and-services`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/schools`, lastModified: "2027-01-02", priority: 0.8 },
    { url: `${site.url}/start`, lastModified: "2027-01-02", priority: 0.8 },
    ...allPages.map((page) => ({ url: `${site.url}${pagePath(page)}`, lastModified: page.updated, priority: 0.8 })),
    { url: `${site.url}/platform`, lastModified: "2026-12-28", priority: 0.4 },
    { url: `${site.url}/privacy`, lastModified: "2026-12-27", priority: 0.2 },
    { url: `${site.url}/terms`, lastModified: "2026-12-26", priority: 0.2 },
    { url: `${site.url}/refund`, lastModified: "2026-12-28", priority: 0.2 },
  ];
}
