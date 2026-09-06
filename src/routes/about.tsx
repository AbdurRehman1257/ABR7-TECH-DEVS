import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeading } from "@/components/site/primitives";
import { FinalCta } from "@/components/site/FinalCta";
import founderPhoto from "@/assets/founder-abdul-rehman.jpg.asset.json";

const title = "About — Engineering Better Business Systems With AI | AB7TECHDEVS AI Systems";
const description =
  "AB7TECHDEVS AI Systems was founded by Abdul Rehman to engineer AI automation and software systems around real business infrastructure.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const principles = [
  {
    title: "Systems, not features",
    body: "An AI feature bolted onto a broken process produces a faster broken process. We model the process first.",
  },
  {
    title: "Integration over replacement",
    body: "The tools your team already uses stay. The system is built around them.",
  },
  {
    title: "Humans on the decisions",
    body: "Automation absorbs repetitive work; people keep authority over judgement calls.",
  },
  {
    title: "Evidence over claims",
    body: "We demonstrate working systems rather than publishing statistics we cannot verify.",
  },
];

function AboutPage() {
  return (
    <>
      <Section className="border-t-0">
        <SectionHeading
          eyebrow="About"
          title="Engineering better business systems with AI."
          body="AB7TECHDEVS AI Systems designs, develops, and deploys intelligent business systems for companies that need infrastructure, not experiments."
        />
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
              <div className="aspect-[4/5] w-full bg-muted">
                <img
                  src={founderPhoto.url}
                  alt="Abdul Rehman — Founder of AB7TECHDEVS AI Systems"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[17px] font-semibold">Abdul Rehman</p>
                <p className="mt-1 font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase">
                  Founder
                </p>
                <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
                  Abdul Rehman founded AB7TECHDEVS AI Systems and is responsible for the company's
                  vision, engineering direction, and the standard applied to every system it ships.
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="eyebrow">Company position</p>
            <p className="mt-5 text-[15.5px] leading-relaxed">
              Most companies do not need another automation tool. They need the space between their
              tools engineered — the handoffs, the follow-ups, the qualification, the data that
              never reaches the CRM. That is the work we do: complete intelligent systems built
              around existing business infrastructure, owned by the client, and designed to evolve.
            </p>
            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              {principles.map((p) => (
                <div key={p.title} className="bg-card p-6">
                  <h3 className="text-[14.5px] font-semibold">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[12.5px] leading-relaxed text-muted-foreground">
              We deliberately publish no client names, awards, revenue figures, or years-of-experience
              claims that have not been supplied and verified.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">Founder&apos;s message</p>
          <blockquote className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-[2rem] sm:leading-[1.25]">
            &ldquo;My goal is not to sell you another AI tool. It is to build a system that removes
            the repetitive work slowing your team down, while keeping your people in control of the
            decisions that matter.&rdquo;
          </blockquote>
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-surface-2 px-4 py-2">
            <img
              src={founderPhoto.url}
              alt="Abdul Rehman"
              className="h-9 w-9 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="text-sm font-semibold">Abdul Rehman</p>
              <p className="text-xs text-muted-foreground">Founder, AB7TECHDEVS AI Systems</p>
            </div>
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
