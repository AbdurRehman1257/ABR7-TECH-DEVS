import { createFileRoute, notFound } from "@tanstack/react-router";
import { Section, SectionHeading } from "@/components/site/primitives";

const docs: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "This policy explains what information ABsoftwaredevs AI Systems collects through this website and how it is handled.",
    sections: [
      {
        h: "Information we collect",
        p: "Details you submit through the consultation form or booking request — name, work email, company, role, and the requirements you describe.",
      },
      {
        h: "How we use it",
        p: "Solely to respond to your enquiry, prepare for a scheduled call, and maintain a record of the engagement. We do not sell or rent personal data.",
      },
      {
        h: "Demo interfaces",
        p: "The pipeline, dashboard, and chat demonstrations on this site run locally in your browser with clearly labelled demo data. Messages you type into them are not transmitted to a person.",
      },
      {
        h: "Retention and requests",
        p: "Contact us to request access to, correction of, or deletion of information you have submitted.",
      },
    ],
  },
  terms: {
    title: "Terms",
    intro: "These terms govern use of this website and its demonstration interfaces.",
    sections: [
      {
        h: "Use of the site",
        p: "Content is provided for information about our services. You may not reproduce it commercially without permission.",
      },
      {
        h: "Demonstration content",
        p: "All figures, records, and conversations shown in the interactive demos are illustrative sample data and do not represent client outcomes or performance guarantees.",
      },
      {
        h: "Engagements",
        p: "Scope, pricing, deliverables, ownership, and timelines are governed exclusively by a signed agreement, not by this website.",
      },
    ],
  },
  security: {
    title: "Security",
    intro:
      "How we approach security when designing and operating systems for enterprise clients.",
    sections: [
      {
        h: "Architecture",
        p: "Access boundaries, data residency, and least-privilege credentials are defined during the architecture phase, before any build begins.",
      },
      {
        h: "Data handling",
        p: "Client data is processed only for the purposes agreed in the engagement, with integration credentials held in managed secret storage.",
      },
      {
        h: "Human oversight",
        p: "Systems are designed so that sensitive or irreversible actions require human review rather than autonomous execution.",
      },
      {
        h: "Reporting an issue",
        p: "If you believe you have found a security issue in one of our systems, contact us through the consultation form and we will respond directly.",
      },
    ],
  },
};

export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => {
    const doc = docs[params.slug];
    if (!doc) throw notFound();
    return { doc };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const t = `${loaderData.doc.title} | ABsoftwaredevs AI Systems`;
    return {
      meta: [
        { title: t },
        { name: "description", content: loaderData.doc.intro },
        { property: "og:title", content: t },
        { property: "og:description", content: loaderData.doc.intro },
        { property: "og:url", content: `/legal/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/legal/${params.slug}` }],
    };
  },
  component: LegalPage,
});

function LegalPage() {
  const { doc } = Route.useLoaderData();
  return (
    <Section className="border-t-0">
      <SectionHeading eyebrow="Legal" title={doc.title} body={doc.intro} />
      <div className="mt-10 max-w-3xl divide-y divide-border rounded-xl border border-border bg-card">
        {doc.sections.map((s) => (
          <div key={s.h} className="p-6">
            <h2 className="text-[15px] font-semibold">{s.h}</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s.p}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
