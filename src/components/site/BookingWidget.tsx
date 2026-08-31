import { useMemo, useState } from "react";
import { ArrowRight, Calendar, Check, Clock, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const slots = ["09:00", "09:30", "10:30", "11:00", "13:30", "14:00", "15:30", "16:00"];

function useMonth() {
  return useMemo(() => {
    const today = new Date();
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    const days: (Date | null)[] = [];
    const offset = (first.getDay() + 6) % 7;
    for (let i = 0; i < offset; i++) days.push(null);
    const total = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= total; d++) days.push(new Date(today.getFullYear(), today.getMonth(), d));
    return { days, today, label: first.toLocaleDateString("en-US", { month: "long", year: "numeric" }) };
  }, []);
}

export function BookingWidget() {
  const { days, today, label } = useMonth();
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const tz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return "UTC";
    }
  }, []);

  if (confirmed) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center shadow-[var(--shadow-card)]">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-success/12">
          <Check className="h-5 w-5 text-success" />
        </span>
        <h3 className="mt-4 text-xl font-semibold">Request confirmed</h3>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
          {date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at{" "}
          {slot} ({tz}). This build is integration-ready — once a live calendar is connected, this
          step writes a real booking and sends the confirmation.
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmed(false);
            setSlot(null);
            setDate(null);
          }}
          className="mt-6 rounded-md border border-border px-4 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Choose another time
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
          <Calendar className="h-3.5 w-3.5" /> Enterprise Strategy Call · 30 min
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
          <Globe className="h-3 w-3" /> {tz}
        </span>
      </div>

      <div className="grid divide-y divide-border lg:grid-cols-[1fr_260px] lg:divide-x lg:divide-y-0">
        <div className="p-5">
          <p className="text-[13px] font-semibold">{label}</p>
          <div className="mt-4 grid grid-cols-7 gap-1 text-center">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} className="font-mono text-[10px] text-muted-foreground uppercase">
                {d}
              </span>
            ))}
            {days.map((d, i) => {
              const disabled =
                !d || d < new Date(today.getFullYear(), today.getMonth(), today.getDate()) || d.getDay() === 0 || d.getDay() === 6;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={disabled}
                  onClick={() => d && setDate(d)}
                  className={cn(
                    "aspect-square rounded-md text-[12.5px] transition-colors",
                    !d && "invisible",
                    disabled && "text-muted-foreground/40",
                    !disabled && "hover:bg-surface-2",
                    d && date && d.toDateString() === date.toDateString()
                      ? "bg-primary text-primary-foreground hover:bg-primary"
                      : "",
                  )}
                >
                  {d?.getDate()}
                </button>
              );
            })}
          </div>
          <p className="mt-4 font-mono text-[10px] text-muted-foreground uppercase">
            Weekdays only · availability confirmed by our team
          </p>
        </div>

        <div className="p-5">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            <Clock className="h-3 w-3" /> Time slots
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                disabled={!date}
                onClick={() => setSlot(s)}
                className={cn(
                  "rounded-md border px-3 py-2 text-[13px] font-medium transition-colors",
                  slot === s
                    ? "border-accent bg-accent/8 text-accent"
                    : "border-border hover:bg-surface-2",
                  !date && "opacity-40",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-t border-border p-5 sm:grid-cols-3">
        <input
          className="h-10 rounded-md border border-input bg-background px-3 text-[13.5px] outline-none focus:border-accent focus:ring-2 focus:ring-ring/20"
          placeholder="Full name"
        />
        <input
          className="h-10 rounded-md border border-input bg-background px-3 text-[13.5px] outline-none focus:border-accent focus:ring-2 focus:ring-ring/20"
          placeholder="Work email"
        />
        <input
          className="h-10 rounded-md border border-input bg-background px-3 text-[13.5px] outline-none focus:border-accent focus:ring-2 focus:ring-ring/20"
          placeholder="Meeting purpose"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-5 py-4">
        <p className="font-mono text-[10.5px] text-muted-foreground">
          {date && slot
            ? `${date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} · ${slot}`
            : "Select a date and time"}
        </p>
        <button
          type="button"
          disabled={!date || !slot}
          onClick={() => setConfirmed(true)}
          className="group inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-navy disabled:opacity-40"
        >
          Confirm Strategy Call
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
