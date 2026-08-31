import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-[13.5px] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-ring/20";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </span>
      <span className="mt-2 block">{children}</span>
      {hint ? <span className="mt-1.5 block text-[11.5px] text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

export function ConsultationForm() {
  const [sent, setSent] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  if (sent) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center shadow-[var(--shadow-card)]">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-success/12">
          <Check className="h-5 w-5 text-success" />
        </span>
        <h3 className="mt-4 text-xl font-semibold">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
          Your details are captured in this demo build. Once the enterprise inbox is connected, this
          form routes directly to the team with your requirements attached.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-md border border-border px-4 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name">
          <input required className={fieldClass} placeholder="Sarah Mitchell" />
        </Field>
        <Field label="Work email">
          <input required type="email" className={fieldClass} placeholder="sarah@company.com" />
        </Field>
        <Field label="Company">
          <input required className={fieldClass} placeholder="Acme Industries" />
        </Field>
        <Field label="Job title">
          <input className={fieldClass} placeholder="Operations Director" />
        </Field>
        <Field label="Company website">
          <input className={fieldClass} placeholder="company.com" />
        </Field>
        <Field label="Team size">
          <select className={cn(fieldClass, "appearance-none")} defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {["1–10", "11–50", "51–200", "201–1000", "1000+"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Primary challenge">
          <textarea
            required
            rows={3}
            className="w-full rounded-md border border-input bg-background p-3 text-[13.5px] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-ring/20"
            placeholder="Where is your business losing time, opportunities, or operational efficiency?"
          />
        </Field>
      </div>

      <div className="mt-5">
        <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          Required services
        </span>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {services.map((s) => {
            const on = selected.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() =>
                  setSelected((v) => (on ? v.filter((x) => x !== s.slug) : [...v, s.slug]))
                }
                className={cn(
                  "rounded-full border px-3 py-1.5 text-[12.5px] transition-colors",
                  on
                    ? "border-accent/40 bg-accent/8 text-accent"
                    : "border-border hover:bg-surface-2",
                )}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field label="Estimated project scope">
          <select className={cn(fieldClass, "appearance-none")} defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {[
              "Single workflow",
              "One business function",
              "Company-wide system",
              "Custom software product",
              "Not sure yet",
            ].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Additional information">
          <input className={fieldClass} placeholder="Anything else we should know" />
        </Field>
      </div>

      <button
        type="submit"
        className="group mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-navy"
      >
        Request an Enterprise Consultation
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
