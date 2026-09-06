import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { services, solutions } from "@/data/services";

const BASE_URL = "https://strat-systems.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/services", changefreq: "weekly", priority: "0.9" },
          { path: "/solutions", changefreq: "monthly", priority: "0.8" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/case-studies", changefreq: "monthly", priority: "0.6" },
          { path: "/resources", changefreq: "monthly", priority: "0.6" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/book", changefreq: "monthly", priority: "0.7" },
        ];

        for (const service of services) {
          entries.push({
            path: `/services/${encodeURIComponent(service.slug)}`,
            changefreq: "monthly",
            priority: "0.8",
          });
        }

        for (const solution of solutions) {
          entries.push({
            path: `/solutions#${encodeURIComponent(solution.slug)}`,
            changefreq: "monthly",
            priority: "0.5",
          });
        }

        for (const slug of ["privacy", "terms", "security"]) {
          entries.push({ path: `/legal/${slug}`, changefreq: "yearly", priority: "0.3" });
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
