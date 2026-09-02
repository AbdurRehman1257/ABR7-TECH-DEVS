import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowUpRight, Cpu, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoLabel, StatusDot } from "./primitives";

const kpis = [
  { label: "Leads Captured", value: 1284, format: "int", delta: "+8.2%" },
  { label: "AI Conversations", value: 3842, format: "int", delta: "+12.6%" },
  { label: "Qualified Leads", value: 428, format: "int", delta: "+6.1%" },
  { label: "Appointments", value: 186, format: "int", delta: "+4.4%" },
  { label: "Conversion Rate", value: 21.4, format: "pct", delta: "+1.8pt" },
  { label: "Revenue Influenced", value: 184600, format: "usd", delta: "+9.3%" },
];

function formatValue(v: number, format: string) {
  if (format === "pct") return `${v.toFixed(1)}%`;
  if (format === "usd") return `$${Math.round(v).toLocaleString("en-US")}`;
  return Math.round(v).toLocaleString("en-US");
}

const feedTemplates = [
  "AI Voice Agent qualified new lead.",
  "CRM record updated.",
  "Strategy call scheduled.",
  "Lead moved to Qualified.",
  "WhatsApp conversation resolved without escalation.",
  "Instagram DM captured new contact.",
  "Automation run completed — 14 records synced.",
  "Follow-up sequence triggered for dormant lead.",
];

const funnel = [
  { label: "Captured", value: 1284 },
  { label: "Engaged", value: 962 },
  { label: "Qualified", value: 428 },
  { label: "Booked", value: 186 },
  { label: "Won", value: 74 },
];

const revenueSeries = [38, 44, 41, 52, 60, 57, 68, 74, 71, 82, 88, 96];

function useTick(ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(i);
  }, [ms]);
  return tick;
}

function clockFrom(index: number) {
  const base = 9 * 3600 + 41 * 60 + 22 + index * 19;
  const h = Math.floor(base / 3600) % 24;
  const m = Math.floor((base % 3600) / 60);
  const s = base % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function LiveDashboard() {
  const tick = useTick(2600);

  const feed = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const idx = tick + (5 - i);
      return {
        id: idx,
        time: clockFrom(idx),
        text: feedTemplates[idx % feedTemplates.length],
      };
    });
  }, [tick]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-raised)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2.5">
          <StatusDot />
          <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
            Operations Console
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase sm:inline-flex">
            <ShieldCheck className="h-3 w-3 text-success" /> System healthy
          </span>
          <DemoLabel />
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-y divide-border border-b border-border sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
        {kpis.map((k, i) => (
          <div key={k.label} className="group p-4 transition-colors hover:bg-surface">
            <p className="font-mono text-[9.5px] tracking-[0.12em] text-muted-foreground uppercase">
              {k.label}
            </p>
            <p className="mt-2 text-[22px] leading-none font-semibold tabular-nums">
              {formatValue(
                k.value + (k.format === "pct" ? (tick % 3) * 0.1 : (tick % 4) * (i + 1)),
                k.format,
              )}
            </p>
            <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-success">
              <ArrowUpRight className="h-3 w-3" />
              {k.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="grid divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Revenue influenced</p>
            <span className="font-mono text-[10px] text-muted-foreground">12 weeks</span>
          </div>
          <div className="mt-5 flex h-32 items-end gap-1.5">
            {revenueSeries.map((v, i) => (
              <div key={i} className="group/bar flex-1">
                <div
                  className={cn(
                    "w-full rounded-t-[3px] transition-all duration-500",
                    i === revenueSeries.length - 1 ? "bg-accent" : "bg-accent/25",
                    "group-hover/bar:bg-accent",
                  )}
                  style={{ height: `${(v / 100) * 128}px` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
            <span>W1</span>
            <span>W12</span>
          </div>
        </div>

        <div className="p-5">
          <p className="eyebrow">Conversion funnel</p>
          <div className="mt-5 space-y-3">
            {funnel.map((f) => (
              <div key={f.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[12.5px] font-medium">{f.label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {f.value.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-[image:var(--gradient-accent)] transition-[width] duration-700"
                    style={{ width: `${(f.value / funnel[0]!.value) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Live activity</p>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase">
              <Activity className="h-3 w-3" /> Streaming
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {feed.map((f) => (
              <li key={f.id} className="animate-rise-in flex gap-3">
                <span className="mt-0.5 font-mono text-[10.5px] text-muted-foreground tabular-nums">
                  {f.time}
                </span>
                <span className="text-[12.5px] leading-snug">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border bg-surface px-4 py-2.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="h-3 w-3" /> 14 automations active
        </span>
        <span className="inline-flex items-center gap-1.5">
          <StatusDot /> Voice agent online
        </span>
        <span className="inline-flex items-center gap-1.5">
          <StatusDot /> CRM sync operational
        </span>
        <span className="ml-auto">Latency 1.2s avg</span>
      </div>
    </div>
  );
}
