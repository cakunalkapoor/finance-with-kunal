import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { BLOG_POSTS, DATA_UPDATED_AT } from "@/lib/site-data";

// Emitted as a static /sitemap.xml at build time (works with output: "export").
export const dynamic = "force-static";

/** `DATA_UPDATED_AT` is display text ("Aug 9, 2026"); fall back to build time
    if it is ever reformatted into something Date can't parse. */
function lastModified(): Date {
  const parsed = new Date(DATA_UPDATED_AT);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

/* Legacy country and blog routes are noindex forwarding stubs. */
const ROUTES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/markets", priority: 0.9, changeFrequency: "daily" },
  { path: "/ai", priority: 0.9, changeFrequency: "daily" },
  { path: "/dashboard", priority: 0.9, changeFrequency: "weekly" },
  { path: "/decisions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/decisions/buy-vs-rent", priority: 0.8, changeFrequency: "monthly" },
  { path: "/decisions/buy-vs-lease", priority: 0.8, changeFrequency: "monthly" },
  { path: "/decisions/gas-hybrid-electric", priority: 0.8, changeFrequency: "monthly" },
  { path: "/decisions/debt-vs-invest", priority: 0.8, changeFrequency: "monthly" },
  { path: "/decisions/smith-manoeuvre", priority: 0.8, changeFrequency: "monthly" },
  { path: "/decisions/implied-cost-of-equity", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ledger", priority: 0.7, changeFrequency: "weekly" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = lastModified();

  const pages: MetadataRoute.Sitemap = ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    changeFrequency,
    priority,
  }));
  return [...pages, ...BLOG_POSTS.map((post) => ({
    url: absoluteUrl(`/ledger/${post.slug}`),
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))];
}
