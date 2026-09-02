import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { solutions, serviceMap } from "@/data/services";
import { Section, SectionHeading } from "@/components/site/primitives";
import { FinalCta } from "@/components/site/FinalCta";

const title = "Solutions by Business Function | ABsoftwaredevs AI Systems";
const description =
  "AI systems mapped to sales, marketing, customer support, operations, revenue operations, and custom software — engineered around your existing infrastructure.";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/solutions" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <Section className="border-t-0">
        <SectionHeading
          eyebrow="Solutions"
          title="Systems mapped to how your business is organised."
          body="Every engagement starts from a business function and the constraint inside it, then works backwards to the system worth building."
        />
      </Section>

      {solutions.map((s, i) => (
        <Section key={s.slug} id={s.slug} tone={i % 2 === 0 ? "surface" : "default"}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="font-mono text-[10px] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{s.name}</h2>
              <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
                {s.body}
              </p>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent"
              >
                Discuss a {s.name.toLowerCase()} system
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {s.services.map((slug) => {
                const svc = serviceMap[slug]!;
                return (
                  <Link
                    key={slug}
                    to="/services/$slug"
                    params={{ slug }}
                    className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
                  >
                    <p className="text-[14px] font-semibold">{svc.name}</p>
                    <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted-foreground">
                      {svc.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-accent">
                      View
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Section>
      ))}

      <FinalCta />
    </>
  );
}
