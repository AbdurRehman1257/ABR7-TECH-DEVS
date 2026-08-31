import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const before = [
  "Manual lead entry",
  "Missed inquiries",
  "Slow response times",
  "Repetitive support",
  "Disconnected systems",
  "Manual follow-ups",
  "Spreadsheet dependency",
  "Limited visibility",
];

const after = [
  "AI lead capture",
  "Instant responses",
  "Automated qualification",
  "CRM synchronization",
  "Automated follow-up",
  "Intelligent routing",
  "Centralized dashboards",
  "Real-time visibility",
];

export function BeforeAfter() {
  const [mode, setMode] = useState<"before" | "after">("after");

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex rounded-lg border border-border bg-surface p-1">
          {(["before", "after"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "rounded-md px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase transition-colors",
                mode === m
                  ? "bg-background text-foreground shadow-[var(--shadow-card)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {m === "before" ? "Manual workflows" : "Intelligent systems"}
            </button>
          ))}
        </div>
        <span className="hidden font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase sm:block">
          Toggle to compare
        </span>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {[
          { key: "before", title: "Before", items: before },
          { key: "after", title: "After", items: after },
        ].map((col) => {
          const isActive = mode === col.key;
          const isAfter = col.key === "after";
          return (
            <div
              key={col.key}
              className={cn(
                "rounded-xl border p-6 transition-all duration-300",
                isActive
                  ? "border-border bg-card shadow-[var(--shadow-card)]"
                  : "border-border/70 bg-surface opacity-55",
              )}
            >
              <div className="flex items-center justify-between">
                <p className="eyebrow">{col.title}</p>
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-[0.12em] uppercase",
                    isAfter ? "text-success" : "text-muted-foreground",
                  )}
                >
                  {isAfter ? "Engineered" : "Manual"}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {col.items.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-border/60 pb-2.5 text-[13.5px] last:border-b-0"
                    style={isActive ? { animation: `rise-in 320ms ${i * 35}ms both` } : undefined}
                  >
                    <span
                      className={cn(
                        "flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full",
                        isAfter ? "bg-success/12 text-success" : "bg-destructive/10 text-destructive",
                      )}
                    >
                      {isAfter ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
        <ArrowRight className="h-4 w-4 text-accent" />
        <p className="text-[13px] text-muted-foreground">
          The transformation is architectural, not cosmetic — the same work moves from people to
          systems, with humans kept on the decisions that matter.
        </p>
      </div>
    </div>
  );
}
