import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Section, SectionHeading } from "@/components/site/primitives";
import { FinalCta } from "@/components/site/FinalCta";

const title = "Services — Enterprise AI Systems | ABsoftwaredevs AI Systems";
const description =
  "AI voice agents, chat agents, automation, WhatsApp and Instagram systems, CRM automation, custom SaaS, and enterprise web development — each engineered around your infrastructure.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesIndex,
});

const groups = ["AI Agents", "Automation", "Software Engineering"] as const;

function ServicesIndex() {
  return (
    <>
      <Section className="border-t-0">
        <SectionHeading
          eyebrow="Service architecture"
          title="AI systems built around your business."
          body="We design, build, integrate, and maintain intelligent systems that remove repetitive work and create measurable operational leverage."
        />
      </Section>

      {groups.map((g, gi) => (
        <Section key={g} tone={gi % 2 === 0 ? "surface" : "default"}>
          <p className="eyebrow">{g}</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) => s.category === g)
              .map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex flex-col bg-card p-6 transition-colors hover:bg-surface"
                >
                  <h2 className="text-[15.5px] font-semibold">{s.name}</h2>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                    {s.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent">
                    View system
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
          </div>
        </Section>
      ))}

      <FinalCta />
    </>
  );
}
