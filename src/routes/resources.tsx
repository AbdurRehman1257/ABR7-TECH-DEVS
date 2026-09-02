import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/primitives";
import { FinalCta } from "@/components/site/FinalCta";

const title = "Resources — AI System Engineering Notes | ABsoftwaredevs AI Systems";
const description =
  "Practical reference material on scoping, integrating, and operating enterprise AI systems — architecture patterns, evaluation, and rollout guidance.";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/resources" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: Resources,
});

const notes = [
  {
    tag: "Scoping",
    title: "How to identify the system worth building first",
    body: "Start from the workflow with the highest repetition and the clearest cost, not the one with the most obvious AI angle.",
  },
  {
    tag: "Architecture",
    title: "Where AI belongs in an operational workflow",
    body: "Use AI for judgement and language; keep routing, permissions, and money movement deterministic.",
  },
  {
    tag: "Integration",
    title: "Designing around the CRM you already have",
    body: "Schema alignment and ownership rules matter more than the vendor. Model the record before the automation.",
  },
  {
    tag: "Evaluation",
    title: "Testing agent behaviour before production",
    body: "Real transcripts, defined pass criteria, and escalation triggers — evaluated before a customer ever reaches the agent.",
  },
  {
    tag: "Operations",
    title: "What to monitor once a system is live",
    body: "Escalation rate, resolution rate, qualification accuracy, and failed-run alerting are the baseline instrument panel.",
  },
  {
    tag: "Governance",
    title: "Keeping humans in control of critical decisions",
    body: "Define the decisions that always require a person, then design the interface that makes review fast.",
  },
];

function Resources() {
  return (
    <>
      <Section className="border-t-0">
        <SectionHeading
          eyebrow="Resources"
          title="How we think about building these systems."
          body="Short reference notes from the work itself — the questions that come up in every enterprise engagement."
        />
      </Section>

      <Section tone="surface">
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <article key={n.title} className="bg-card p-6">
              <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                {n.tag}
              </span>
              <h2 className="mt-3 text-[15px] font-semibold">{n.title}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{n.body}</p>
            </article>
          ))}
        </div>
        <Link
          to="/contact"
          className="group mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent"
        >
          Ask a specific question
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <FinalCta />
    </>
  );
}
