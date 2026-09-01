import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="border-t border-border bg-navy py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow text-navy-foreground/60">Next step</p>
          <h2 className="mt-3 text-3xl font-semibold text-navy-foreground sm:text-[2.6rem] sm:leading-[1.1]">
            Your next competitive advantage could be automated.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-foreground/70">
            Tell us where your business is losing time, opportunities, or operational efficiency.
            We'll help identify the system worth building.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 rounded-md bg-background px-5 py-3 text-[13.5px] font-medium text-foreground transition-transform hover:-translate-y-0.5"
            >
              Book an Enterprise Strategy Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/25 px-5 py-3 text-[13.5px] font-medium text-navy-foreground transition-colors hover:bg-navy-foreground/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
