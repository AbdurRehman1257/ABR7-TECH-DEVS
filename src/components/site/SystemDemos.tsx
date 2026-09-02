import { useEffect, useRef, useState } from "react";
import { Phone, PhoneOff, Send, Instagram, MessageCircle, Database, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoLabel, StatusDot } from "./primitives";

type Msg = { from: "user" | "ai"; text: string; time: string };

function now(offset = 0) {
  const d = new Date(Date.now() + offset);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

const whatsappReplies: Record<string, string> = {
  Sales:
    "Understood. For sales we typically deploy AI lead qualification plus CRM automation — inbound leads are scored, answered within seconds, and written to your pipeline automatically. How many inbound leads do you handle each month?",
  "Customer Support":
    "For support we deploy a grounded chat and voice layer that resolves repetitive questions and escalates anything sensitive to your team with full context. Which channels does your support run on today?",
  Marketing:
    "For marketing we build unified capture across ads, forms, and DMs, with automated qualification and follow-up sequences tied to pipeline reporting. What is your primary acquisition channel?",
  Operations:
    "For operations we map the workflow as it runs today, then automate the repetitive steps with AI decisioning where judgement is needed. Which process costs your team the most hours?",
};

const instagramReplies: Record<string, string> = {
  "Pricing range":
    "Systems are scoped individually rather than sold as fixed packages, because the integration surface differs per company. I can arrange a scoping call where our team gives you a concrete number.",
  "See examples":
    "I can walk you through how a lead flows from a DM into qualification, booking, and CRM. Want me to send the system overview and book a short call?",
  "Book a call":
    "Perfect. Can I take your name, work email, and company so our team can prepare before the call?",
};

function ChatShell({
  title,
  subtitle,
  icon,
  meta,
  messages,
  suggestions,
  onSuggest,
  onSend,
  typing,
  accentClass,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  meta: string[];
  messages: Msg[];
  suggestions: string[];
  onSuggest: (s: string) => void;
  onSend: (s: string) => void;
  typing: boolean;
  accentClass: string;
}) {
  const [draft, setDraft] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3">
          <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", accentClass)}>
            {icon}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">{title}</p>
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase">
              <StatusDot /> {subtitle}
            </p>
          </div>
          <DemoLabel>Demo interface</DemoLabel>
        </div>

        <div ref={scroller} className="h-[340px] space-y-3 overflow-y-auto bg-surface/50 p-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn(
                "animate-rise-in max-w-[82%] rounded-lg px-3 py-2 text-[13px] leading-relaxed",
                m.from === "ai"
                  ? "rounded-tl-sm border border-border bg-background"
                  : "ml-auto rounded-tr-sm bg-navy text-navy-foreground",
              )}
            >
              {m.text}
              <span
                className={cn(
                  "mt-1 block font-mono text-[9.5px]",
                  m.from === "ai" ? "text-muted-foreground" : "text-navy-foreground/60",
                )}
              >
                {m.time}
              </span>
            </div>
          ))}
          {typing ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg rounded-tl-sm border border-border bg-background px-3 py-2.5">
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
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSuggest(s)}
                className="rounded-full border border-border px-2.5 py-1 text-[12px] transition-colors hover:border-accent/40 hover:bg-accent/6 hover:text-accent"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              onSend(draft.trim());
              setDraft("");
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message…"
              className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-ring/20"
            />
            <button
              type="submit"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-navy"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>

      <div className="space-y-3">
        {meta.map((m) => (
          <div
            key={m}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-3.5 py-3"
          >
            <span className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
              {m.split("::")[0]}
            </span>
            <span className="text-[12.5px] font-medium">{m.split("::")[1]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function useChat(initial: Msg[], replies: Record<string, string>, fallback: string) {
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [typing, setTyping] = useState(false);

  const push = (text: string) => {
    setMessages((m) => [...m, { from: "user", text, time: now() }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "ai", text: replies[text] ?? fallback, time: now() }]);
    }, 1100);
  };

  return { messages, typing, push };
}

function WhatsAppDemo() {
  const { messages, typing, push } = useChat(
    [
      { from: "user", text: "Hi, I want to know more about your services.", time: now(-120000) },
      {
        from: "ai",
        text: "Absolutely. I can help you find the right solution. Are you looking to automate sales, customer support, marketing, or internal operations?",
        time: now(-118000),
      },
    ],
    whatsappReplies,
    "Thanks — noted. So I can route this correctly: is this for sales, customer support, marketing, or internal operations?",
  );

  return (
    <ChatShell
      title="ABsoftwaredevs AI Systems"
      subtitle="AI Active · WhatsApp-style demo"
      icon={<MessageCircle className="h-4 w-4 text-background" />}
      accentClass="bg-success"
      meta={[
        "Channel::WhatsApp Business API",
        "Response time::1.2s",
        "Lead qualification::ON",
        "Human takeover::Available",
        "CRM sync::Enabled",
      ]}
      messages={messages}
      typing={typing}
      suggestions={["Sales", "Customer Support", "Marketing", "Operations"]}
      onSuggest={push}
      onSend={push}
    />
  );
}

function InstagramDemo() {
  const { messages, typing, push } = useChat(
    [
      { from: "user", text: "How much does your AI automation cost?", time: now(-90000) },
      {
        from: "ai",
        text: "Good question. Cost depends on the systems involved and how deeply they integrate with your existing tools, so we scope rather than quote a fixed package. What are you trying to automate first?",
        time: now(-88000),
      },
    ],
    instagramReplies,
    "Got it. I can capture your details and have our team follow up with a scoped recommendation. What's the best work email for you?",
  );

  return (
    <ChatShell
      title="Direct Messages"
      subtitle="AI Agent Active · Social DM demo"
      icon={<Instagram className="h-4 w-4 text-background" />}
      accentClass="bg-violet"
      meta={[
        "Channel::Instagram DM",
        "Lead detected::Yes",
        "Intent::Pricing enquiry",
        "CRM sync::Enabled",
        "Handoff::Sales team",
      ]}
      messages={messages}
      typing={typing}
      suggestions={["Pricing range", "See examples", "Book a call"]}
      onSuggest={push}
      onSend={push}
    />
  );
}

const voiceScript = [
  { from: "ai", text: "Hi, you've reached ABsoftwaredevs AI Systems. How can I help you today?" },
];

const voiceOptions: Record<string, string[]> = {
  "Book a Strategy Call": [
    "Happy to arrange that. I have availability this week — I'll confirm the slot by email and add it to your calendar.",
    "Booking confirmed. I've written the call, intent, and qualification summary to your CRM record.",
  ],
  "Ask About Services": [
    "We build AI voice and chat agents, automation across WhatsApp and Instagram, CRM automation, and custom software. Which area is most relevant to your team?",
  ],
  "Learn About Automation": [
    "Automation here means connecting your workflows, CRM, and customer channels into one system, with AI handling the repetitive judgement steps. Would you like a scoping call with our team?",
  ],
};

function VoiceDemo() {
  const [live, setLive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [lines, setLines] = useState(voiceScript);

  useEffect(() => {
    if (!live) return;
    const i = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(i);
  }, [live]);

  const duration = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent">
              <Phone className="h-4 w-4 text-background" />
            </span>
            <div>
              <p className="text-[13px] font-semibold">AI Voice Agent</p>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase">
                <StatusDot /> {live ? "Live" : "Standby"}
              </p>
            </div>
          </div>
          <span className="font-mono text-[13px] tabular-nums">{live ? duration : "02:41"}</span>
        </div>

        <div className="flex h-[132px] items-center justify-center gap-[3px] border-b border-border bg-surface/50 px-4">
          {Array.from({ length: 56 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "w-[3px] origin-center rounded-full",
                live ? "bg-accent" : "bg-border-strong",
              )}
              style={{
                height: `${18 + ((i * 37) % 60)}px`,
                animation: live ? `bar-flow ${700 + ((i * 53) % 700)}ms ease-in-out infinite` : undefined,
                transform: live ? undefined : "scaleY(0.22)",
              }}
            />
          ))}
        </div>

        <div className="h-[150px] space-y-2.5 overflow-y-auto p-4">
          {lines.map((l, i) => (
            <p key={i} className="animate-rise-in text-[13px] leading-relaxed">
              <span className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                {l.from === "ai" ? "Agent" : "Caller"}
              </span>
              <span className="mt-0.5 block">{l.text}</span>
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-border p-3">
          {!live ? (
            <button
              type="button"
              onClick={() => {
                setLive(true);
                setSeconds(0);
                setLines(voiceScript);
              }}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-navy"
            >
              <Phone className="h-3.5 w-3.5" /> Start Demo
            </button>
          ) : (
            <>
              {Object.keys(voiceOptions).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() =>
                    setLines((l) => [
                      ...l,
                      { from: "user", text: o },
                      ...voiceOptions[o]!.map((t) => ({ from: "ai" as const, text: t })),
                    ])
                  }
                  className="rounded-full border border-border px-2.5 py-1 text-[12px] transition-colors hover:border-accent/40 hover:bg-accent/6 hover:text-accent"
                >
                  {o}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setLive(false)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 font-mono text-[10px] tracking-wide uppercase hover:bg-surface-2"
              >
                <PhoneOff className="h-3 w-3" /> End
              </button>
            </>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {[
          "Caller::+1 (555) 000-0000",
          "Intent::Enterprise Consultation",
          "Qualification::94%",
          "Sentiment::Positive",
          "Next action::Strategy call",
        ].map((m) => (
          <div
            key={m}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-3.5 py-3"
          >
            <span className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
              {m.split("::")[0]}
            </span>
            <span className="text-[12.5px] font-medium">{m.split("::")[1]}</span>
          </div>
        ))}
        <DemoLabel>Simulated call</DemoLabel>
      </div>
    </div>
  );
}

function CrmDemo() {
  const stages = [
    { name: "New", deals: ["Northwind Logistics", "Vertex Health"] },
    { name: "Contacted", deals: ["Acme Industries"] },
    { name: "Qualified", deals: ["Sarah Mitchell — Acme", "Brightline Group"] },
    { name: "Meeting Booked", deals: ["Kestrel Manufacturing"] },
  ];
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s) => (
          <div key={s.name} className="rounded-xl border border-border bg-surface p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
                {s.name}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">{s.deals.length}</span>
            </div>
            <div className="mt-3 space-y-2">
              {s.deals.map((d) => (
                <div
                  key={d}
                  className="rounded-lg border border-border bg-background p-3 transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <p className="text-[12.5px] font-medium">{d}</p>
                  <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                    Auto-routed · Owner: Sales Team
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-border bg-surface px-4 py-3 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
        <span className="inline-flex items-center gap-1.5">
          <Database className="h-3 w-3" /> Records synced automatically
        </span>
        <span className="inline-flex items-center gap-1.5">
          <StatusDot /> Routing rules active
        </span>
        <DemoLabel />
      </div>
    </div>
  );
}

function MarketingDemo() {
  const steps = [
    { label: "Capture", detail: "Ads, forms, DMs, chat, calls", value: 1284 },
    { label: "Enrich", detail: "Company, role, intent signals", value: 1150 },
    { label: "Score", detail: "Fit and urgency scoring", value: 962 },
    { label: "Sequence", detail: "Channel-appropriate follow-up", value: 604 },
    { label: "Handoff", detail: "Routed to sales with context", value: 428 },
  ];
  return (
    <div className="grid gap-3 lg:grid-cols-5">
      {steps.map((s, i) => (
        <div key={s.label} className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
            <Megaphone className="h-3.5 w-3.5 text-accent" />
          </div>
          <p className="mt-3 text-[13.5px] font-semibold">{s.label}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{s.detail}</p>
          <p className="mt-3 font-mono text-[18px] font-semibold tabular-nums">
            {s.value.toLocaleString("en-US")}
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${(s.value / steps[0]!.value) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const tabs = [
  { key: "whatsapp", label: "WhatsApp AI", node: <WhatsAppDemo /> },
  { key: "instagram", label: "Instagram AI", node: <InstagramDemo /> },
  { key: "voice", label: "AI Voice Agent", node: <VoiceDemo /> },
  { key: "crm", label: "CRM Automation", node: <CrmDemo /> },
  { key: "marketing", label: "AI Marketing", node: <MarketingDemo /> },
] as const;

export function SystemDemos({ initial }: { initial?: string }) {
  const [active, setActive] = useState(
    Math.max(0, tabs.findIndex((t) => t.key === initial)),
  );
  return (
    <div>
      <div className="flex gap-1 overflow-x-auto border-b border-border pb-px">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "relative shrink-0 px-3.5 py-2.5 text-[13px] font-medium transition-colors",
              i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
            {i === active ? (
              <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent" />
            ) : null}
          </button>
        ))}
      </div>
      <div className="pt-8">{tabs[active]!.node}</div>
    </div>
  );
}

export function SingleDemo({ kind }: { kind: string }) {
  if (kind === "voice") return <VoiceDemo />;
  if (kind === "instagram") return <InstagramDemo />;
  if (kind === "crm") return <CrmDemo />;
  if (kind === "marketing") return <MarketingDemo />;
  return <WhatsAppDemo />;
}
