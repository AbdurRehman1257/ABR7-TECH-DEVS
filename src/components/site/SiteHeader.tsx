import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { services, solutions } from "@/data/services";

function LogoMark() {
  return (
    <svg viewBox="0 0 120 64" className="h-9 w-auto" aria-hidden="true">
      <defs>
        <linearGradient id="ab7grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.55 0.24 264)" />
          <stop offset="100%" stopColor="oklch(0.62 0.19 245)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#ab7grad)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M4 58 L28 6 L46 44" />
        <path d="M18 40 L38 40" />
        <path d="M52 8 H80 a13 13 0 0 1 0 26 H56 M56 34 H80 a13 13 0 0 1 0 26 H52" />
        <path d="M92 8 H116 L98 58" />
      </g>
    </svg>
  );
}

function Wordmark() {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <LogoMark />
      <span className="text-[19px] leading-none font-extrabold tracking-tight">
        <span className="text-accent">AB7</span>
        <span className="text-foreground">TECHDEVS</span>{" "}
        <span className="text-accent">AI</span>{" "}
        <span className="font-medium text-foreground/80">Systems</span>
      </span>
    </Link>
  );
}

const navLinks = [
  { label: "Case Studies", to: "/case-studies" },
  { label: "About", to: "/about" },
  { label: "Resources", to: "/resources" },
] as const;

export function AnnouncementBar() {
  return (
    <div className="border-b border-border bg-surface">
      <div className="container-x flex items-center justify-between gap-4 py-2.5">
        <span className="inline-flex items-center gap-2.5 text-[13px] text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Enterprise AI systems engineered for measurable growth.
        </span>
        <Link
          to="/solutions"
          className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground"
        >
          Explore systems
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}


function MegaPanel({ kind, onNavigate }: { kind: "solutions" | "services"; onNavigate: () => void }) {
  if (kind === "solutions") {
    return (
      <div className="grid w-[620px] grid-cols-2 gap-1 p-3">
        {solutions.map((s) => (
          <Link
            key={s.slug}
            to="/solutions"
            hash={s.slug}
            onClick={onNavigate}
            className="rounded-lg p-3 transition-colors hover:bg-surface-2"
          >
            <span className="text-[13px] font-semibold">{s.name}</span>
            <span className="mt-1 block text-[12px] leading-relaxed text-muted-foreground">
              {s.body}
            </span>
          </Link>
        ))}
      </div>
    );
  }
  return (
    <div className="w-[720px] p-3">
      <div className="grid grid-cols-2 gap-1">
        {services.map((s) => (
          <Link
            key={s.slug}
            to="/services/$slug"
            params={{ slug: s.slug }}
            onClick={onNavigate}
            className="rounded-lg p-3 transition-colors hover:bg-surface-2"
          >
            <span className="text-[13px] font-semibold">{s.name}</span>
            <span className="mt-1 block line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
              {s.short}
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-border px-3 pt-3">
        <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
          Full service architecture
        </span>
        <Link
          to="/services"
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-accent"
        >
          All services <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<"solutions" | "services" | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div
        className={cn(
          "container-x flex items-center justify-between transition-[height] duration-300",
          scrolled ? "h-14" : "h-[68px]",
        )}
      >
        <Wordmark />

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setOpen(null)}>
          {(["solutions", "services"] as const).map((kind) => (
            <div key={kind} className="relative" onMouseEnter={() => setOpen(kind)}>
              <Link
                to={kind === "solutions" ? "/solutions" : "/services"}
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {kind === "solutions" ? "Solutions" : "Services"}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-muted-foreground transition-transform",
                    open === kind && "rotate-180",
                  )}
                />
              </Link>
              {open === kind ? (
                <div className="absolute top-full left-0 pt-2">
                  <div className="animate-rise-in overflow-hidden rounded-xl border border-border bg-popover shadow-[var(--shadow-raised)]">
                    <MegaPanel kind={kind} onNavigate={() => setOpen(null)} />
                  </div>
                </div>
              ) : null}
            </div>
          ))}
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "text-foreground" }}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/services"
            className="rounded-md border border-border px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-surface-2"
          >
            See Our Systems
          </Link>
          <Link
            to="/book"
            className="group inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-navy"
          >
            Book a Strategy Call
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobile((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border lg:hidden"
        >
          {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobile ? (
        <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="container-x space-y-6 py-6">
            <div>
              <p className="eyebrow">Solutions</p>
              <div className="mt-3 grid gap-1">
                {solutions.map((s) => (
                  <Link
                    key={s.slug}
                    to="/solutions"
                    hash={s.slug}
                    onClick={() => setMobile(false)}
                    className="rounded-md px-2 py-2 text-[14px] font-medium hover:bg-surface-2"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Services</p>
              <div className="mt-3 grid gap-1">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    onClick={() => setMobile(false)}
                    className="rounded-md px-2 py-2 text-[14px] font-medium hover:bg-surface-2"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="grid gap-1">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobile(false)}
                  className="rounded-md px-2 py-2 text-[14px] font-medium hover:bg-surface-2"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="grid gap-2">
              <Link
                to="/contact"
                onClick={() => setMobile(false)}
                className="rounded-md border border-border px-4 py-2.5 text-center text-[14px] font-medium"
              >
                Enterprise Consultation
              </Link>
              <Link
                to="/book"
                onClick={() => setMobile(false)}
                className="rounded-md bg-primary px-4 py-2.5 text-center text-[14px] font-medium text-primary-foreground"
              >
                Book a Strategy Call
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
