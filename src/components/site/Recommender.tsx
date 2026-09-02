import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { serviceMap, type ServiceSlug } from "@/data/services";

type Question = {
  id: string;
  label: string;
  options: { label: string; weights: Partial<Record<ServiceSlug, number>> }[];
};

const questions: Question[] = [
  {
    id: "improve",
    label: "What are you trying to improve?",
    options: [
      { label: "Sales conversion", weights: { "crm-automation": 3, "ai-voice-agents": 2 } },
      { label: "Customer response time", weights: { "ai-chat-agents": 3, "whatsapp-automation": 2 } },
      { label: "Internal efficiency", weights: { "ai-automation": 3, "custom-saas-development": 2 } },
      { label: "Marketing performance", weights: { "ai-marketing-systems": 3, "instagram-automation": 2 } },
    ],
  },
  {
    id: "time",
    label: "Where are you losing the most time?",
    options: [
      { label: "Answering repetitive questions", weights: { "ai-chat-agents": 3, "whatsapp-automation": 2 } },
      { label: "Qualifying leads", weights: { "ai-voice-agents": 3, "crm-automation": 2 } },
      { label: "Moving data between tools", weights: { "ai-automation": 3, "crm-automation": 2 } },
      { label: "Manual reporting and admin", weights: { "ai-automation": 2, "custom-saas-development": 3 } },
    ],
  },
  {
    id: "volume",
    label: "How many leads or customers do you handle monthly?",
    options: [
      { label: "Under 100", weights: { "ai-chat-agents": 2 } },
      { label: "100 – 500", weights: { "crm-automation": 2, "whatsapp-automation": 2 } },
      { label: "500 – 2,000", weights: { "ai-voice-agents": 2, "crm-automation": 3 } },
      { label: "2,000+", weights: { "ai-automation": 3, "custom-ai-systems": 2 } },
    ],
  },
  {
    id: "systems",
    label: "What systems do you currently use?",
    options: [
      { label: "A CRM we rely on", weights: { "crm-automation": 3 } },
      { label: "Spreadsheets and inboxes", weights: { "ai-automation": 3, "crm-automation": 2 } },
      { label: "Several disconnected tools", weights: { "ai-automation": 3, "custom-ai-systems": 2 } },
      { label: "Custom internal software", weights: { "custom-saas-development": 3, "custom-ai-systems": 2 } },
    ],
  },
  {
    id: "channels",
    label: "Which channels do customers contact you through?",
    options: [
      { label: "Phone", weights: { "ai-voice-agents": 3 } },
      { label: "WhatsApp", weights: { "whatsapp-automation": 3 } },
      { label: "Instagram / social", weights: { "instagram-automation": 3 } },
      { label: "Website and email", weights: { "ai-chat-agents": 3, "ai-marketing-systems": 2 } },
    ],
  },
  {
    id: "goal",
    label: "What is your primary goal?",
    options: [
      { label: "More qualified pipeline", weights: { "ai-marketing-systems": 2, "crm-automation": 3 } },
      { label: "Lower operational cost", weights: { "ai-automation": 3 } },
      { label: "Better customer experience", weights: { "ai-chat-agents": 2, "ai-voice-agents": 2 } },
      { label: "A product we own", weights: { "custom-saas-development": 3, "enterprise-web-development": 2 } },
    ],
  },
  {
    id: "level",
    label: "What level of automation are you considering?",
    options: [
      { label: "Start with one workflow", weights: { "ai-automation": 2, "ai-chat-agents": 2 } },
      { label: "Automate a full function", weights: { "crm-automation": 2, "ai-marketing-systems": 2 } },
      { label: "Company-wide system", weights: { "custom-ai-systems": 3, "ai-automation": 2 } },
      { label: "Build proprietary software", weights: { "custom-saas-development": 3, "custom-ai-systems": 2 } },
    ],
  },
];

export function Recommender() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const done = step >= questions.length;

  const result = useMemo(() => {
    if (!done) return null;
    const scores: Partial<Record<ServiceSlug, number>> = {};
    questions.forEach((q) => {
      const chosen = q.options.find((o) => o.label === answers[q.id]);
      if (!chosen) return;
      Object.entries(chosen.weights).forEach(([k, v]) => {
        scores[k as ServiceSlug] = (scores[k as ServiceSlug] ?? 0) + (v as number);
      });
    });
    const ranked = (Object.entries(scores) as [ServiceSlug, number][])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([slug]) => serviceMap[slug]!);
    return ranked;
  }, [answers, done]);

  const q = questions[Math.min(step, questions.length - 1)]!;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
          System recommendation engine
        </span>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
          {Math.min(step + 1, questions.length)} / {questions.length}
        </span>
      </div>

      <div className="h-0.5 w-full bg-surface-2">
        <div
          className="h-full bg-accent transition-[width] duration-500"
          style={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }}
        />
      </div>

      {!done ? (
        <div className="p-6 sm:p-8">
          <p className="eyebrow">Question {step + 1}</p>
          <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{q.label}</h3>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {q.options.map((o) => (
              <button
                key={o.label}
                type="button"
                onClick={() => {
                  setAnswers((a) => ({ ...a, [q.id]: o.label }));
                  setStep((s) => s + 1);
                }}
                className={cn(
                  "group rounded-lg border border-border px-4 py-3.5 text-left text-[13.5px] font-medium transition-all",
                  "hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-card)]",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  {o.label}
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
              </button>
            ))}
          </div>
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="mt-6 font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase hover:text-foreground"
            >
              ← Back
            </button>
          ) : null}
        </div>
      ) : (
        <div className="p-6 sm:p-8">
          <p className="eyebrow">Recommended solution</p>
          <h3 className="mt-2 text-xl font-semibold sm:text-2xl">
            {result && result.length
              ? `${result[0]!.name}${result[1] ? ` + ${result[1]!.name}` : ""}`
              : "Custom AI Systems"}
          </h3>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            Based on your answers — {Object.values(answers).slice(0, 3).join(", ").toLowerCase()} —
            this combination targets the constraint you described first, then removes the manual
            handling around it.
          </p>

          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {(result ?? []).map((s, i) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group rounded-lg border border-border p-4 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  {i === 0 ? "PRIMARY" : "SUPPORTING"}
                </span>
                <p className="mt-2 text-[14px] font-semibold">{s.name}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {s.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-accent">
                  View system <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-surface p-4">
            <p className="eyebrow">Expected workflow</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {(result?.[0]?.workflow ?? []).map((w, i, arr) => (
                <span key={w} className="flex items-center gap-2">
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-[12px] font-medium">
                    {w}
                  </span>
                  {i < arr.length - 1 ? (
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-navy"
            >
              Discuss This System
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setAnswers({});
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-surface-2"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Start over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
