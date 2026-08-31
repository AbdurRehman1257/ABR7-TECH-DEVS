import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageSquare, Send, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusDot } from "./primitives";

const faq: { q: string; a: string }[] = [
  {
    q: "What services do you provide?",
    a: "AI voice agents, AI chat agents, AI automation, AI-powered marketing systems, WhatsApp and Instagram automation, CRM automation, custom SaaS development, enterprise web development, and custom AI systems.",
  },
  {
    q: "How much does an AI system cost?",
    a: "Systems are scoped individually — the integration surface and workflow complexity drive cost, so we do not publish fixed pricing. A strategy call produces a concrete scope and figure.",
  },
  {
    q: "Can you integrate with our CRM?",
    a: "Yes. Systems are built around your existing infrastructure, including HubSpot, Salesforce, Pipedrive, Zoho, and custom databases.",
  },
  {
    q: "How long does implementation take?",
    a: "Timelines depend on the systems involved and how many integrations are in scope. We give you a delivery plan after the technical discovery rather than an estimate before it.",
  },
  {
    q: "Do you build custom SaaS?",
    a: "Yes — full product engineering, including architecture, application development, AI features, auth, billing, and deployment.",
  },
  {
    q: "Can AI voice agents handle real customers?",
    a: "They are built for production use: real-time speech, grounded answers, qualification, booking, and escalation to a human on defined triggers.",
  },
  {
    q: "Do you work with enterprises?",
    a: "Yes. The company is structured around enterprise engagements — systems designed to integrate with existing business infrastructure and governance requirements.",
  },
];

type Msg = { from: "user" | "ai"; text: string };

export function AskAB() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "ai",
      text: "Hi — I'm AB AI. Ask me anything about our systems, services, or how an engagement works.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing, open]);

  const answer = (question: string) => {
    setMessages((m) => [...m, { from: "user", text: question }]);
    setTyping(true);
    const match = faq.find(
      (f) =>
        f.q.toLowerCase() === question.toLowerCase() ||
        question
          .toLowerCase()
          .split(/\s+/)
          .filter((w) => w.length > 4)
          .some((w) => f.q.toLowerCase().includes(w)),
    );
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          from: "ai",
          text:
            match?.a ??
            "I only answer from information our team has published, so I won't guess on that one. The fastest route is a short strategy call — our team can answer it directly.",
        },
      ]);
    }, 900);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-[13px] font-medium shadow-[var(--shadow-raised)] transition-all hover:-translate-y-0.5",
          open && "opacity-0 pointer-events-none",
        )}
      >
        <Sparkles className="h-3.5 w-3.5 text-accent" />
        Ask AB AI
      </button>

      {open ? (
        <div className="animate-rise-in fixed right-4 bottom-4 z-50 flex h-[540px] max-h-[calc(100vh-2rem)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-raised)]">
          <div className="flex items-start justify-between gap-3 border-b border-border bg-surface px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy">
                <MessageSquare className="h-4 w-4 text-navy-foreground" />
              </span>
              <div>
                <p className="text-[13px] font-semibold">AB AI Assistant</p>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase">
                  <StatusDot /> Ask anything about our systems
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-md p-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto bg-surface/40 p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "animate-rise-in max-w-[88%] rounded-lg px-3 py-2 text-[13px] leading-relaxed",
                  m.from === "ai"
                    ? "rounded-tl-sm border border-border bg-background"
                    : "ml-auto rounded-tr-sm bg-navy text-navy-foreground",
                )}
              >
                {m.text}
              </div>
            ))}
            {typing ? (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                    style={{ animation: `pulse-dot 1.1s ${i * 160}ms ease-in-out infinite` }}
                  />
                ))}
              </div>
            ) : null}
          </div>

          <div className="border-t border-border p-3">
            <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto">
              {faq.map((f) => (
                <button
                  key={f.q}
                  type="button"
                  onClick={() => answer(f.q)}
                  className="rounded-full border border-border px-2.5 py-1 text-[11.5px] transition-colors hover:border-accent/40 hover:bg-accent/6 hover:text-accent"
                >
                  {f.q}
                </button>
              ))}
            </div>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.trim()) return;
                answer(draft.trim());
                setDraft("");
              }}
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask a question…"
                className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-ring/20"
              />
              <button
                type="submit"
                aria-label="Send"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-navy"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-medium text-accent"
            >
              Talk to our team <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
