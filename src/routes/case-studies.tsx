import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/primitives";
import { FinalCta } from "@/components/site/FinalCta";

const title = "Case Studies | ABsoftwaredevs AI Systems";
const description =
  "How we document enterprise AI system engagements: problem, system built, implementation, and verified business impact — published only with client approval.";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/case-studies" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/case-studies" }],
  }),
  component: CaseStudies,
});

const structure = [
  { step: "Problem", body: "The operational constraint, in the client's own terms, with the cost of leaving it unsolved." },
  { step: "System", body: "The architecture we designed: channels, decision logic, integrations, and where humans stay in control." },
  { step: "Implementation", body: "How it was delivered — discovery, build phases, rollout, and change management." },
  { step: "Outcome", body: "Verified business impact. Qualitative where numbers are not released; never estimated." },
];

function CaseStudies() {
  return (
    <>
      <Section className="border-t-0">
        <SectionHeading
          eyebrow="Case studies"
          title="Published only when the client and the numbers are real."
          body="We do not fabricate client names, logos, testimonials, or results. Case studies appear here as engagements are approved for release."
        />
      </Section>

      <Section tone="surface">
        <p className="eyebrow">How each case study is documented</p>
        <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {structure.map((s, i) => (
            <div key={s.step} className="bg-card p-6">
              <span className="font-mono text-[10px] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 text-[15px] font-semibold">{s.step}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-border bg-card px-5 py-4 font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase">
          {["Client", "Industry", "Challenge", "System built", "Implementation", "Results", "Technology", "Business impact"].map(
            (f) => (
              <span key={f}>{f}</span>
            ),
          )}
        </div>
      </Section>

      <Section>
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="eyebrow">Status</p>
          <h2 className="mt-3 text-2xl font-semibold">No released case studies yet.</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            Rather than filling this page with invented clients and statistics, we let the live
            product demonstrations speak. Explore the working systems, or ask us directly what we
            have built in your sector.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              hash="systems"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-navy"
            >
              See our systems in action
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
            >
              Ask about relevant work
            </Link>
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
