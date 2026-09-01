import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import { LeadPipeline } from "@/components/site/LeadPipeline";
import { LiveDashboard } from "@/components/site/LiveDashboard";
import { SystemDemos } from "@/components/site/SystemDemos";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Recommender } from "@/components/site/Recommender";
import { FinalCta } from "@/components/site/FinalCta";
import { Section, SectionHeading } from "@/components/site/primitives";
import { services, solutions } from "@/data/services";

const title = "ABsoftwaredevs AI Systems | Enterprise AI Automation & Software Systems";
const description =
  "ABsoftwaredevs AI Systems builds enterprise AI automation, intelligent agents, custom software, and AI-powered business systems designed around real operational workflows.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const trustCapabilities = [
  "AI Systems",
  "Enterprise Automation",
  "Custom Software",
  "CRM Infrastructure",
  "Customer Experience",
  "Revenue Operations",
];

const whyPoints = [
  { title: "Business First", body: "Every system starts with the business problem, not the technology." },
  { title: "Enterprise Architecture", body: "Systems are designed to integrate with existing business infrastructure." },
  { title: "Built Around Your Workflow", body: "No generic one-size-fits-all automation packages." },
  { title: "Human + AI", body: "AI handles repetitive work while humans remain in control of critical decisions." },
  { title: "Measurable Outcomes", body: "Systems are designed around operational efficiency, speed, conversion, and revenue impact." },
  { title: "Long-Term Infrastructure", body: "We build systems that can evolve with the organization." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="container-x relative py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                Enterprise AI Systems
              </span>
              <h1 className="mt-5 text-[2.4rem] leading-[1.06] font-semibold sm:text-[3.15rem]">
                Turn your business into an intelligent operating system.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                ABsoftwaredevs AI Systems designs and deploys enterprise-grade AI automation and
                software systems that connect your customers, workflows, data, and teams into one
                intelligent operating environment.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/book"
                  className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-navy"
                >
                  Book an Enterprise Strategy Call
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#systems"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
                >
                  <Play className="h-3.5 w-3.5" /> Watch the System Work
                </a>
              </div>
              <p className="mt-7 font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase">
                AI Automation · Voice AI · Custom Software · Enterprise Systems
              </p>
            </div>

            <div className="lg:pl-2">
              <LeadPipeline />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-border bg-surface">
        <div className="container-x flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-sm text-[13.5px] font-medium">
            Designed for teams that need more than another automation tool.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {trustCapabilities.map((c) => (
              <span
                key={c}
                className="font-mono text-[10.5px] tracking-[0.14em] text-muted-foreground uppercase"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD */}
      <Section>
        <SectionHeading
          eyebrow="Operations intelligence"
          title="Your business. Running intelligently."
          body="A centralized intelligence layer connecting leads, conversations, automation, customers, and revenue."
        />
        <div className="mt-10">
          <LiveDashboard />
        </div>
      </Section>

      {/* DEMOS */}
      <Section id="systems" tone="surface">
        <SectionHeading
          eyebrow="Live product demonstrations"
          title="See our systems in action."
          body="These are working interface demonstrations, not screenshots. Interact with them the way your customers would."
        />
        <div className="mt-10">
          <SystemDemos />
        </div>
      </Section>

      {/* SERVICES */}
      <Section>
        <SectionHeading
          eyebrow="Services"
          title="AI systems built around your business."
          body="We design, build, integrate, and maintain intelligent systems that remove repetitive work and create measurable operational leverage."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group flex flex-col bg-card p-6 transition-colors hover:bg-surface"
            >
              <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                {s.category}
              </span>
              <h3 className="mt-3 text-[15.5px] font-semibold">{s.name}</h3>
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

      {/* BEFORE / AFTER */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Transformation"
          title="From manual workflows to intelligent systems."
          body="The same operational work, moved from people and spreadsheets into engineered systems."
        />
        <BeforeAfter />
      </Section>

      {/* SOLUTIONS */}
      <Section>
        <SectionHeading
          eyebrow="Solutions by function"
          title="Systems mapped to how your business is organised."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <Link
              key={s.slug}
              to="/solutions"
              hash={s.slug}
              className="group rounded-xl border border-border p-6 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
            >
              <h3 className="text-[15px] font-semibold">{s.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{s.body}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent">
                Explore
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* WHY US */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Why ABsoftwaredevs AI Systems"
          title="We don't just add AI. We engineer systems."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {whyPoints.map((p, i) => (
            <div key={p.title} className="bg-card p-6">
              <span className="font-mono text-[10px] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[15px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* RECOMMENDER */}
      <Section id="recommendation">
        <SectionHeading
          eyebrow="Guided scoping"
          title="What should we build for you?"
          body="Seven questions. A concrete system recommendation based on the constraint you describe — not a generic quiz result."
        />
        <div className="mt-10">
          <Recommender />
        </div>
      </Section>

      {/* SOCIAL PROOF (restrained, factual) */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="How we establish trust"
          title="Evidence through engineering, not borrowed logos."
          body="We don't publish client names, testimonials, or performance statistics we cannot verify. What we show instead is the system itself."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            "Enterprise-ready architecture",
            "Custom-built systems",
            "AI + software engineering",
            "CRM integration",
            "Multi-channel automation",
          ].map((t) => (
            <div key={t} className="rounded-xl border border-border bg-card p-5">
              <p className="text-[13.5px] font-medium">{t}</p>
            </div>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
