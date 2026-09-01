import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { serviceMap, services } from "@/data/services";
import { Section, SectionHeading } from "@/components/site/primitives";
import { SingleDemo } from "@/components/site/SystemDemos";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = serviceMap[params.slug];
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    }
    const t = `${loaderData.service.name} | ABsoftwaredevs AI Systems`;
    const d = loaderData.service.summary;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/services/${params.slug}` },
        { name: "twitter:title", content: t },
        { name: "twitter:description", content: d },
      ],
      links: [{ rel: "canonical", href: `/services/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: loaderData.service.name,
            description: d,
            provider: { "@type": "Organization", name: "ABsoftwaredevs AI Systems" },
          }),
        },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_30%_0%,black,transparent)]" />
        <div className="container-x relative py-16 sm:py-20">
          <nav className="font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase">
            <Link to="/services" className="hover:text-foreground">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span>{service.category}</span>
          </nav>
          <h1 className="mt-5 max-w-3xl text-[2.2rem] leading-[1.08] font-semibold sm:text-[2.9rem]">
            {service.name}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {service.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-navy"
            >
              Book an Enterprise Strategy Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
            >
              Discuss this system
            </Link>
          </div>
        </div>
      </section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">The business problem</p>
            <ul className="mt-5 space-y-3">
              {service.problem.map((p) => (
                <li key={p} className="flex gap-3 border-b border-border pb-3 text-[14px]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">The system we build</p>
            <p className="mt-5 text-[15px] leading-relaxed">{service.solution}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {service.workflow.map((w, i, arr) => (
                <span key={w} className="flex items-center gap-2">
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[10.5px] tracking-wide uppercase">
                    {w}
                  </span>
                  {i < arr.length - 1 ? (
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How the system works" title="Implementation, step by step." />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {service.how.map((h, i) => (
            <div key={h.title} className="bg-card p-6">
              <span className="font-mono text-[10px] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[14.5px] font-semibold">{h.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{h.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Interactive demo"
          title="See it running."
          body="A working demonstration of the interface pattern this system uses."
        />
        <div className="mt-10">
          <SingleDemo kind={service.demo} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow">Key capabilities</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {service.capabilities.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-3.5 py-3 text-[13px]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Integrations</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {service.integrations.map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-muted-foreground"
                >
                  {i}
                </span>
              ))}
            </div>
            <p className="eyebrow mt-8">Use cases</p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-muted-foreground">
              {service.useCases.map((u) => (
                <li key={u} className="border-b border-border pb-2">
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Business outcomes" title="What changes operationally." />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {service.outcomes.map((o) => (
            <div key={o.label} className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                {o.label}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed">{o.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <p className="eyebrow">Case study</p>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            We publish case studies only with client approval and verified outcomes. No client
            names, metrics, or results are shown here until they are confirmed and released.{" "}
            <Link to="/case-studies" className="font-medium text-accent">
              See our case study approach →
            </Link>
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
          {service.faq.map((f) => (
            <div key={f.q} className="p-6">
              <p className="text-[14.5px] font-semibold">{f.q}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="eyebrow mt-14">Related systems</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {others.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group rounded-xl border border-border p-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
            >
              <p className="text-[14px] font-semibold">{s.name}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent">
                View <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
