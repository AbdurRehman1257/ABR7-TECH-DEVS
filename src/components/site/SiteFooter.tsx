import { Link } from "@tanstack/react-router";
import { solutions } from "@/data/services";
import logoAsset from "@/assets/ab7-logo.jpg.asset.json";

const footerServices = [
  { slug: "ai-voice-agents", name: "AI Voice Agents" },
  { slug: "ai-chat-agents", name: "AI Chat Agents" },
  { slug: "ai-automation", name: "AI Automation" },
  { slug: "custom-saas-development", name: "Custom SaaS" },
  { slug: "enterprise-web-development", name: "Enterprise Web Development" },
  { slug: "custom-ai-systems", name: "Custom AI Systems" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-x grid gap-10 py-16 md:grid-cols-4">
        <div className="md:pr-8">
          <div className="flex items-center gap-2.5">
            <img
              src={logoAsset.url}
              alt="AB7TECHDEVS logo"
              className="h-8 w-8 rounded-[7px] object-cover"
            />
            <span className="text-[13px] font-semibold">AB7TECHDEVS AI Systems</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
            Intelligent systems for modern enterprises. Designed, engineered, and deployed around
            your existing business infrastructure.
          </p>
        </div>

        <div>
          <p className="eyebrow">Solutions</p>
          <ul className="mt-4 space-y-2.5">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/solutions"
                  hash={s.slug}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Services</p>
          <ul className="mt-4 space-y-2.5">
            {footerServices.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Company</p>
          <ul className="mt-4 space-y-2.5">
            {[
              { to: "/about", label: "About" },
              { to: "/case-studies", label: "Case Studies" },
              { to: "/contact", label: "Contact" },
              { to: "/resources", label: "Resources" },
              { to: "/book", label: "Book a Strategy Call" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-wide text-muted-foreground">
            © 2026 AB7TECHDEVS AI Systems — Founded by Abdul Rehman
          </p>
          <div className="flex gap-5 text-[12px] text-muted-foreground">
            <Link to="/legal/$slug" params={{ slug: "privacy" }} className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/legal/$slug" params={{ slug: "terms" }} className="hover:text-foreground">
              Terms
            </Link>
            <Link to="/legal/$slug" params={{ slug: "security" }} className="hover:text-foreground">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
