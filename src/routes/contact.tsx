import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeading } from "@/components/site/primitives";
import { ConsultationForm } from "@/components/site/ConsultationForm";
import { Recommender } from "@/components/site/Recommender";

const title = "Enterprise Consultation | ABsoftwaredevs AI Systems";
const description =
  "Tell us where your business is losing time or opportunities. Request an enterprise consultation and we'll identify the AI system worth building.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <Section className="border-t-0">
        <SectionHeading
          eyebrow="Enterprise consultation"
          title="Let's engineer your next system."
          body="A short, structured conversation about the constraint you're solving — not a sales call."
        />
        <div className="mt-10">
          <ConsultationForm />
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Not sure what to ask for?"
          title="What should we build for you?"
          body="Answer seven questions and get a concrete system recommendation before you speak to anyone."
        />
        <div className="mt-10">
          <Recommender />
        </div>
      </Section>
    </>
  );
}
