import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Pause,
  Play,
  RotateCcw,
  Building2,
  Sparkles,
  MessageSquare,
  ListChecks,
  Database,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusDot } from "./primitives";

const stages = [
  { id: 1, key: "lead", label: "New Lead", icon: Building2 },
  { id: 2, key: "intelligence", label: "AI Detects", icon: Sparkles },
  { id: 3, key: "outreach", label: "AI Contacts", icon: MessageSquare },
  { id: 4, key: "qualify", label: "Qualification", icon: ListChecks },
  { id: 5, key: "crm", label: "CRM", icon: Database },
  { id: 6, key: "won", label: "Conversion", icon: Trophy },
] as const;

const crmStatuses = ["New Lead", "Contacted", "Qualified", "Meeting Booked", "Client"];

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="group/field flex items-baseline justify-between gap-4 border-b border-border/70 py-2 last:border-b-0">
      <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </span>
      <span
        className={cn(
          "text-right text-[13px] font-medium transition-colors group-hover/field:text-accent",
          mono && "font-mono text-[12px]",
        )}
      >
        {value}
      </span>
    </div>
  );
}

function StageLead() {
  return (
    <div className="animate-rise-in space-y-4">
      <div className="flex items-center justify-between">
        <span className="eyebrow">New Enterprise Lead</span>
        <span className="rounded-full border border-accent/25 bg-accent/8 px-2 py-0.5 font-mono text-[10px] tracking-wide text-accent uppercase">
          Incoming
        </span>
      </div>
      <div className="rounded-lg border border-border bg-surface p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-[13px] font-semibold text-navy-foreground">
            SM
          </span>
          <div>
            <p className="text-[15px] font-semibold">Sarah Mitchell</p>
            <p className="text-[12px] text-muted-foreground">
              Operations Director · Acme Industries
            </p>
          </div>
        </div>
        <div className="mt-3">
          <Field label="Source" value="Website" />
          <Field label="Status" value="New Lead" />
          <Field label="Received" value="09:41:22" mono />
        </div>
      </div>
    </div>
  );
}

function StageIntelligence() {
  return (
    <div className="animate-rise-in space-y-4">
      <div className="flex items-center justify-between">
        <span className="eyebrow">AI Lead Intelligence</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase">
          <StatusDot /> Processing
        </span>
      </div>
      <div className="rounded-lg border border-border bg-surface p-4">
        <Field label="Intent" value="Enterprise inquiry" />
        <Field label="Detected need" value="Automation + CRM" />
        <Field label="Estimated value" value="$25,000+" mono />
        <Field label="Priority" value="High" />
      </div>
      <div className="space-y-2">
        {["Enriching company profile", "Matching service catalogue", "Scoring intent signals"].map(
          (t, i) => (
            <div key={t} className="flex items-center gap-2.5">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${88 - i * 14}%`, transition: "width 700ms ease" }}
                />
              </div>
              <span className="w-44 shrink-0 font-mono text-[10px] text-muted-foreground">{t}</span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function StageOutreach() {
  return (
    <div className="animate-rise-in space-y-4">
      <div className="flex items-center justify-between">
        <span className="eyebrow">AI Outreach</span>
        <div className="flex gap-1">
          {["WhatsApp", "Email", "Voice"].map((c, i) => (
            <span
              key={c}
              className={cn(
                "rounded border px-1.5 py-0.5 font-mono text-[9px] tracking-wide uppercase",
                i === 0
                  ? "border-accent/30 bg-accent/8 text-accent"
                  : "border-border text-muted-foreground",
              )}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2.5 rounded-lg border border-border bg-surface p-4">
        <div className="max-w-[85%] rounded-lg rounded-tl-sm border border-border bg-background px-3 py-2 text-[13px] leading-relaxed">
          Hi Sarah, thanks for reaching out to ABsoftwaredevs AI Systems. I can help arrange a
          consultation with our team.
          <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
            AI Agent · 09:41:24
          </span>
        </div>
        <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-sm bg-navy px-3 py-2 text-[13px] leading-relaxed text-navy-foreground">
          Yes — we're looking at automating lead handling across sales and support.
          <span className="mt-1 block font-mono text-[10px] text-navy-foreground/60">
            Sarah · 09:41:31
          </span>
        </div>
      </div>
    </div>
  );
}

function StageQualify() {
  const items = ["Budget", "Timeline", "Requirements", "Decision Maker", "Urgency"];
  return (
    <div className="animate-rise-in space-y-4">
      <span className="eyebrow">Qualification extracted</span>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {items.map((i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-[13px]"
          >
            <Check className="h-3.5 w-3.5 text-success" />
            {i}
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-surface p-4">
        <div className="flex items-baseline justify-between">
          <span className="eyebrow">Lead score</span>
          <span className="font-mono text-2xl font-semibold">94<span className="text-sm text-muted-foreground">/100</span></span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-accent" style={{ width: "94%" }} />
        </div>
      </div>
    </div>
  );
}

function StageCrm() {
  return (
    <div className="animate-rise-in space-y-4">
      <div className="flex items-center justify-between">
        <span className="eyebrow">CRM record created</span>
        <span className="font-mono text-[10px] text-muted-foreground">OPP-2841</span>
      </div>
      <div className="rounded-lg border border-border bg-surface p-4">
        <Field label="Contact" value="Sarah Mitchell" />
        <Field label="Opportunity" value="Enterprise Opportunity" />
        <Field label="Status" value="Qualified" />
        <Field label="Deal value" value="$25,000" mono />
        <Field label="Owner" value="Sales Team" />
        <Field label="Next action" value="Strategy Call" />
      </div>
    </div>
  );
}

function StageWon() {
  return (
    <div className="animate-rise-in space-y-4">
      <span className="eyebrow">Pipeline progression</span>
      <div className="space-y-1.5">
        {crmStatuses.map((s, i) => (
          <div
            key={s}
            className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-2"
            style={{ animation: `rise-in 380ms ${i * 90}ms both` }}
          >
            <span
              className={cn(
                "flex h-4 w-4 items-center justify-center rounded-full",
                i === crmStatuses.length - 1 ? "bg-success" : "bg-accent/15",
              )}
            >
              <Check
                className={cn(
                  "h-2.5 w-2.5",
                  i === crmStatuses.length - 1 ? "text-background" : "text-accent",
                )}
              />
            </span>
            <span className="text-[13px] font-medium">{s}</span>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-success/30 bg-success/6 p-4">
        <p className="text-[15px] font-semibold">Enterprise Client Won</p>
        <p className="mt-1 font-mono text-[12px] text-muted-foreground">
          $25,000 opportunity · closed from an inbound web form
        </p>
      </div>
    </div>
  );
}

const stageBodies = [StageLead, StageIntelligence, StageOutreach, StageQualify, StageCrm, StageWon];

export function LeadPipeline() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % stages.length), 3600);
    return () => clearTimeout(t);
  }, [playing, active]);

  const replay = useCallback(() => {
    setActive(0);
    setPlaying(true);
  }, []);

  const Body = stageBodies[active]!;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-raised)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2.5">
          <StatusDot />
          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
            Live System Demo
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="hidden text-[12px] font-medium sm:block">
            From Lead → Conversation → CRM → Client
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] tracking-wide uppercase transition-colors hover:bg-surface-2"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] tracking-wide uppercase transition-colors hover:bg-surface-2"
          >
            <RotateCcw className="h-3 w-3" /> Replay
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[240px_1fr]">
        <ol className="flex gap-1 overflow-x-auto border-b border-border bg-surface/60 p-2 lg:block lg:space-y-1 lg:overflow-visible lg:border-r lg:border-b-0 lg:p-3">
          {stages.map((s, i) => {
            const Icon = s.icon;
            const done = i < active;
            return (
              <li key={s.key} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => {
                    setActive(i);
                    setPlaying(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left transition-colors",
                    i === active ? "bg-background shadow-[var(--shadow-card)]" : "hover:bg-background/60",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10px]",
                      i === active
                        ? "border-accent/30 bg-accent/10 text-accent"
                        : done
                          ? "border-success/30 bg-success/10 text-success"
                          : "border-border text-muted-foreground",
                    )}
                  >
                    {done ? <Check className="h-3 w-3" /> : <Icon className="h-3 w-3" />}
                  </span>
                  <span className="whitespace-nowrap">
                    <span
                      className={cn(
                        "block text-[12.5px] font-medium",
                        i !== active && "text-muted-foreground",
                      )}
                    >
                      {s.label}
                    </span>
                    <span className="hidden font-mono text-[9px] tracking-wide text-muted-foreground uppercase lg:block">
                      Stage {s.id}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="min-h-[400px] p-5 sm:p-6">
          <Body />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-border bg-surface px-4 py-2.5">
        <div className="flex flex-1 gap-1">
          {stages.map((s, i) => (
            <span
              key={s.key}
              className={cn(
                "h-0.5 flex-1 rounded-full transition-colors",
                i <= active ? "bg-accent" : "bg-border",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setActive((a) => (a + 1) % stages.length);
          }}
          className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase transition-colors hover:text-foreground"
        >
          Next stage <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
