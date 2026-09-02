import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeading } from "@/components/site/primitives";
import { BookingWidget } from "@/components/site/BookingWidget";

const title = "Book an Enterprise Strategy Call | ABsoftwaredevs AI Systems";
const description =
  "Book a 30-minute enterprise strategy call to scope an AI automation or custom software system around your existing business infrastructure.";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/book" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: Book,
});

const agenda = [
  "Where the operational cost sits today",
  "Which system would remove it",
  "How it integrates with your current stack",
  "What implementation would realistically involve",
];

function Book() {
  return (
    <Section className="border-t-0">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <SectionHeading
            eyebrow="30 minutes"
            title="Book an enterprise strategy call."
            body="A technical, specific conversation with our team about the system worth building."
          />
          <ul className="mt-8 space-y-3">
            {agenda.map((a, i) => (
              <li key={a} className="flex gap-3 border-b border-border pb-3 text-[13.5px]">
                <span className="font-mono text-[11px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
        <BookingWidget />
      </div>
    </Section>
  );
}
