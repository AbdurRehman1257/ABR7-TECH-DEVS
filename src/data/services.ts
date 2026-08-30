export type ServiceSlug =
  | "ai-voice-agents"
  | "ai-chat-agents"
  | "ai-automation"
  | "ai-marketing-systems"
  | "whatsapp-automation"
  | "instagram-automation"
  | "crm-automation"
  | "custom-saas-development"
  | "enterprise-web-development"
  | "custom-ai-systems";

export type Service = {
  slug: ServiceSlug;
  name: string;
  short: string;
  summary: string;
  category: "AI Agents" | "Automation" | "Software Engineering";
  problem: string[];
  solution: string;
  how: { title: string; body: string }[];
  capabilities: string[];
  integrations: string[];
  workflow: string[];
  outcomes: { label: string; body: string }[];
  useCases: string[];
  faq: { q: string; a: string }[];
  demo: "voice" | "whatsapp" | "instagram" | "crm" | "marketing" | "pipeline";
};

export const services: Service[] = [
  {
    slug: "ai-voice-agents",
    name: "AI Voice Agents",
    short:
      "24/7 intelligent voice systems for inbound and outbound conversations, qualification, booking, support, and customer communication.",
    summary:
      "Production voice agents that answer, qualify, route, and book — with full transcripts and CRM write-back on every call.",
    category: "AI Agents",
    problem: [
      "Inbound calls go unanswered outside business hours",
      "Sales teams spend hours qualifying calls that never convert",
      "No structured record of what was said on a call",
      "Call routing depends on whoever happens to pick up",
    ],
    solution:
      "A voice agent layer that sits in front of your phone infrastructure: it answers instantly, follows your qualification logic, books into real calendars, escalates to humans on defined triggers, and writes a structured summary into your CRM.",
    how: [
      { title: "Telephony connection", body: "The agent is attached to your existing numbers or a new routed line." },
      { title: "Conversation design", body: "Intents, qualification logic, escalation rules, and tone are modelled on your actual sales and support scripts." },
      { title: "Live handling", body: "Real-time speech, interruption handling, and grounded answers from your own knowledge base." },
      { title: "Write-back", body: "Transcript, intent, score, and next action are pushed to your CRM and notification channels." },
    ],
    capabilities: [
      "Inbound answering with sub-second pickup",
      "Outbound follow-up and reactivation campaigns",
      "Qualification scoring against your criteria",
      "Calendar booking and rescheduling",
      "Live human escalation and warm transfer",
      "Full transcripts, recordings, and call analytics",
      "Multilingual conversation handling",
    ],
    integrations: ["Twilio", "HubSpot", "Salesforce", "Pipedrive", "Google Calendar", "Slack", "Zapier / n8n", "Custom REST APIs"],
    workflow: ["Call received", "Intent detected", "Caller qualified", "Booking or escalation", "CRM record written"],
    outcomes: [
      { label: "Coverage", body: "Every inbound call is answered, including nights and weekends." },
      { label: "Speed", body: "Qualification happens during the first conversation, not days later." },
      { label: "Visibility", body: "Every call becomes structured, searchable data." },
    ],
    useCases: ["Inbound enterprise enquiries", "Appointment setting", "Support triage", "Lead reactivation", "After-hours coverage"],
    faq: [
      { q: "Can it transfer to a human?", a: "Yes. Escalation triggers are defined with you — keywords, sentiment, deal size, or an explicit caller request." },
      { q: "Does it work with our current phone number?", a: "In most cases yes, through call forwarding or SIP routing. We confirm feasibility during the technical discovery." },
      { q: "How long does deployment take?", a: "Timelines depend on scope and integrations, and are scoped in the strategy call rather than promised up front." },
    ],
    demo: "voice",
  },
  {
    slug: "ai-chat-agents",
    name: "AI Chat Agents",
    short: "Intelligent conversational systems across websites, messaging platforms, and customer channels.",
    summary:
      "Grounded chat agents that answer from your own content, qualify visitors, and hand off cleanly to your team.",
    category: "AI Agents",
    problem: [
      "Website visitors leave before anyone replies",
      "Support answers the same questions hundreds of times",
      "Chat widgets that cannot answer anything specific",
      "No connection between chat conversations and the CRM",
    ],
    solution:
      "A chat agent grounded in your documentation, pricing logic, and service catalogue, with qualification built into the conversation and structured handoff to humans.",
    how: [
      { title: "Knowledge ingestion", body: "Your documents, site content, and internal FAQs become the agent's grounded source." },
      { title: "Conversation policy", body: "What it may answer, what it must escalate, and what it must never claim." },
      { title: "Qualification", body: "The agent collects the fields your sales team actually needs." },
      { title: "Handoff", body: "Conversations move to a human with full context attached." },
    ],
    capabilities: [
      "Grounded answers with source control",
      "Multi-channel deployment (web, app, messaging)",
      "Lead capture and qualification",
      "Human handoff with transcript context",
      "Conversation analytics and gap detection",
    ],
    integrations: ["Website / web app", "Slack", "HubSpot", "Intercom-style inboxes", "Custom APIs"],
    workflow: ["Visitor opens chat", "Intent classified", "Grounded answer", "Qualification", "Handoff or booking"],
    outcomes: [
      { label: "Deflection", body: "Repetitive questions stop reaching your team." },
      { label: "Capture", body: "Anonymous traffic becomes identified, qualified pipeline." },
    ],
    useCases: ["Pre-sales questions", "Support deflection", "Onboarding guidance", "Product discovery"],
    faq: [
      { q: "Will it invent answers?", a: "The agent is constrained to your supplied knowledge and is configured to escalate rather than speculate." },
      { q: "Can it run on more than one channel?", a: "Yes — the same policy and knowledge layer can drive web, WhatsApp, and social DMs." },
    ],
    demo: "whatsapp",
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    short: "Connect workflows, applications, CRM systems, databases, notifications, and internal processes.",
    summary: "Operational automation that removes repetitive internal work and keeps every system in sync.",
    category: "Automation",
    problem: [
      "Data is re-keyed between tools by hand",
      "Processes live in someone's head, not in a system",
      "Errors surface days after they happen",
      "Spreadsheets act as the integration layer",
    ],
    solution:
      "An automation layer that models your real process: triggers, decisions, AI reasoning steps where judgement is needed, and deterministic actions where it is not.",
    how: [
      { title: "Process mapping", body: "We document the workflow as it actually runs today." },
      { title: "Decision design", body: "Where AI adds judgement and where rules must stay deterministic." },
      { title: "Implementation", body: "Built against your systems with logging and retry behaviour." },
      { title: "Observability", body: "Every run is visible, auditable, and alertable." },
    ],
    capabilities: [
      "Cross-system data synchronisation",
      "Document and email processing",
      "AI classification and extraction",
      "Approval and exception routing",
      "Scheduled and event-driven runs",
      "Error alerting and run history",
    ],
    integrations: ["CRMs", "Google Workspace", "Microsoft 365", "Databases", "n8n / Make / Zapier", "Custom APIs"],
    workflow: ["Trigger event", "Validate + enrich", "AI decision step", "System actions", "Audit log"],
    outcomes: [
      { label: "Time recovered", body: "Manual handling is removed from the critical path." },
      { label: "Consistency", body: "The process runs the same way every time." },
    ],
    useCases: ["Lead routing", "Invoice and document handling", "Onboarding workflows", "Internal reporting"],
    faq: [
      { q: "Do we have to replace our tools?", a: "No. Automation is built around the infrastructure you already run." },
      { q: "What happens when something fails?", a: "Runs are logged, retried where safe, and escalated to a human owner otherwise." },
    ],
    demo: "crm",
  },
  {
    slug: "ai-marketing-systems",
    name: "AI-Powered Marketing Systems",
    short: "Automated lead capture, qualification, follow-up, campaign workflows, personalization, and marketing intelligence.",
    summary: "A marketing operations layer where capture, qualification, and follow-up run as one connected system.",
    category: "Automation",
    problem: [
      "Leads arrive from many channels into no single place",
      "Follow-up depends on someone remembering",
      "Campaign performance is reported, not acted on",
      "Personalisation stops at a first name token",
    ],
    solution:
      "Unified capture across channels, AI qualification and segmentation, automated multi-touch follow-up, and reporting tied to pipeline rather than vanity metrics.",
    how: [
      { title: "Capture unification", body: "Forms, ads, DMs, chat, and calls land in one structured pipeline." },
      { title: "Scoring and segmentation", body: "Leads are enriched and prioritised automatically." },
      { title: "Sequenced follow-up", body: "Channel-appropriate follow-up runs until a human takes over." },
      { title: "Attribution", body: "Reporting connects source to qualified pipeline." },
    ],
    capabilities: [
      "Multi-channel lead capture",
      "AI qualification and scoring",
      "Automated nurture sequences",
      "Dynamic personalisation",
      "Campaign and pipeline reporting",
    ],
    integrations: ["Meta / Google ad platforms", "Email providers", "CRMs", "Analytics", "WhatsApp Business API"],
    workflow: ["Capture", "Enrich", "Score", "Sequence", "Report"],
    outcomes: [
      { label: "Response time", body: "New leads receive a relevant reply immediately." },
      { label: "Pipeline clarity", body: "Marketing reporting reflects qualified opportunity, not clicks." },
    ],
    useCases: ["Paid lead follow-up", "Event and webinar pipelines", "Reactivation campaigns"],
    faq: [
      { q: "Does this replace our marketing team?", a: "No. It removes the manual operations layer so the team works on strategy and creative." },
    ],
    demo: "marketing",
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    short: "AI-powered customer conversations, lead qualification, support, booking, and CRM synchronization.",
    summary: "A WhatsApp channel that behaves like a product surface: instant, grounded, and connected to your CRM.",
    category: "AI Agents",
    problem: [
      "WhatsApp enquiries are answered from a personal phone",
      "No record of conversations in the CRM",
      "Response times collapse outside working hours",
    ],
    solution:
      "An AI-operated WhatsApp channel handling enquiries, qualification, booking, and support, with human takeover and complete CRM synchronisation.",
    how: [
      { title: "Business API setup", body: "The channel is connected through the official WhatsApp Business API." },
      { title: "Conversation flows", body: "Enquiry, qualification, booking, and support flows are modelled on your process." },
      { title: "Human takeover", body: "Your team can step into any conversation at any point." },
      { title: "Sync", body: "Contacts, transcripts, and outcomes land in your CRM." },
    ],
    capabilities: [
      "Instant replies 24/7",
      "Qualification inside the conversation",
      "Appointment booking",
      "Media and document handling",
      "Team inbox with human takeover",
      "Template and campaign messaging",
    ],
    integrations: ["WhatsApp Business API", "CRMs", "Calendars", "Payment links", "Custom APIs"],
    workflow: ["Message received", "Intent detected", "Qualified", "Booked or escalated", "CRM synced"],
    outcomes: [
      { label: "Availability", body: "The channel is staffed continuously." },
      { label: "Traceability", body: "Every conversation is recorded against a contact." },
    ],
    useCases: ["Inbound sales enquiries", "Support triage", "Booking confirmations", "Order and status updates"],
    faq: [
      { q: "Is this compliant?", a: "The system runs on the official WhatsApp Business API with template and opt-in rules respected." },
    ],
    demo: "whatsapp",
  },
  {
    slug: "instagram-automation",
    name: "Instagram Automation",
    short: "Automated DM conversations, lead capture, qualification, and customer engagement.",
    summary: "Turn social DMs from an unmanaged inbox into a qualified, measurable acquisition channel.",
    category: "AI Agents",
    problem: [
      "DMs pile up unanswered",
      "Comment interest never becomes a conversation",
      "No qualification, no CRM, no attribution",
    ],
    solution:
      "AI DM handling with comment-to-DM triggers, qualification, service recommendation, and contact capture pushed into your CRM.",
    how: [
      { title: "Account connection", body: "Connected through the official Instagram messaging integration." },
      { title: "Trigger design", body: "Comment keywords, story replies, and ad clicks start structured conversations." },
      { title: "Qualification", body: "The agent captures need, scope, and contact details." },
      { title: "Routing", body: "Qualified conversations are routed to sales with context." },
    ],
    capabilities: [
      "Automated DM responses",
      "Comment-to-DM automation",
      "Story reply handling",
      "Lead capture and qualification",
      "CRM synchronisation",
    ],
    integrations: ["Instagram messaging", "CRMs", "Calendars", "Email"],
    workflow: ["DM or comment", "Intent detected", "Qualified", "Contact captured", "Routed to sales"],
    outcomes: [
      { label: "Recovered demand", body: "Interest expressed socially reaches your pipeline." },
    ],
    useCases: ["Creator and brand enquiries", "Service businesses", "Product questions", "Campaign follow-up"],
    faq: [{ q: "Can our team reply manually?", a: "Yes — human takeover is always available in the shared inbox." }],
    demo: "instagram",
  },
  {
    slug: "crm-automation",
    name: "CRM Automation",
    short: "Automate lead routing, pipeline updates, follow-ups, qualification, reporting, and sales workflows.",
    summary: "Make the CRM reflect reality automatically, so pipeline data is trustworthy without manual upkeep.",
    category: "Automation",
    problem: [
      "Reps update records late or never",
      "Leads sit unassigned",
      "Pipeline stages are inconsistent",
      "Reporting cannot be trusted",
    ],
    solution:
      "An automation layer that creates, enriches, routes, and advances records from real activity — calls, chats, forms, and meetings.",
    how: [
      { title: "Schema alignment", body: "Stages, fields, and ownership rules are defined once and enforced." },
      { title: "Activity capture", body: "Conversations across channels write structured data to the record." },
      { title: "Routing rules", body: "Ownership is assigned by territory, value, or capacity." },
      { title: "Reporting", body: "Dashboards are built on data the system maintains." },
    ],
    capabilities: [
      "Automatic record creation and enrichment",
      "Round-robin and rule-based routing",
      "Stage progression from real activity",
      "Follow-up task automation",
      "Duplicate detection and hygiene",
      "Pipeline reporting",
    ],
    integrations: ["HubSpot", "Salesforce", "Pipedrive", "Zoho", "Airtable", "Custom databases"],
    workflow: ["Activity captured", "Record created or matched", "Enriched and scored", "Routed", "Stage advanced"],
    outcomes: [
      { label: "Data quality", body: "Pipeline data stays current without rep effort." },
      { label: "Speed to lead", body: "Assignment happens in seconds, not hours." },
    ],
    useCases: ["Sales pipeline hygiene", "Lead routing", "Renewal tracking", "Sales reporting"],
    faq: [{ q: "Which CRM do you recommend?", a: "The one your team will actually use. We build around your existing choice." }],
    demo: "crm",
  },
  {
    slug: "custom-saas-development",
    name: "Custom SaaS Development",
    short: "Design and develop custom software platforms, dashboards, portals, internal tools, and AI-powered SaaS products.",
    summary: "Product engineering for platforms that need real architecture, not another no-code patch.",
    category: "Software Engineering",
    problem: [
      "Off-the-shelf tools do not match the business model",
      "Internal tooling is a spreadsheet with permissions problems",
      "No-code prototypes hit a hard ceiling",
    ],
    solution:
      "Full product engineering: architecture, design system, application development, AI integration, auth, billing, and deployment.",
    how: [
      { title: "Product definition", body: "Scope, users, and the core workflow the product must serve." },
      { title: "Architecture", body: "Data model, permissions, integrations, and AI surface area." },
      { title: "Build", body: "Iterative delivery with working software at each stage." },
      { title: "Operate", body: "Deployment, monitoring, and ongoing iteration." },
    ],
    capabilities: [
      "Multi-tenant application architecture",
      "Role-based access control",
      "Customer portals and dashboards",
      "Billing and subscription flows",
      "AI features integrated into the product",
      "API design and third-party integrations",
    ],
    integrations: ["Postgres", "Auth providers", "Stripe", "Model providers", "Analytics", "Cloud hosting"],
    workflow: ["Definition", "Architecture", "Design system", "Build", "Launch", "Iterate"],
    outcomes: [
      { label: "Fit", body: "Software matches the business model instead of constraining it." },
      { label: "Ownership", body: "You own the codebase and the roadmap." },
    ],
    useCases: ["Internal operations platforms", "Client portals", "Vertical SaaS products", "AI-native tools"],
    faq: [{ q: "Do we own the code?", a: "Yes. Ownership and handover terms are agreed before the build starts." }],
    demo: "pipeline",
  },
  {
    slug: "enterprise-web-development",
    name: "Enterprise Web Development",
    short: "High-performance corporate websites, web applications, customer portals, and enterprise-grade digital experiences.",
    summary: "Fast, accessible, well-engineered web platforms that hold up to enterprise scrutiny.",
    category: "Software Engineering",
    problem: [
      "The website does not reflect the quality of the company",
      "Slow pages and poor mobile experience",
      "Content changes require a developer",
      "No measurement of what converts",
    ],
    solution:
      "Design-led, engineering-grade web builds: performance budgets, semantic structure, accessibility, CMS where needed, and conversion instrumentation.",
    how: [
      { title: "Discovery", body: "Audience, positioning, and the conversion the site must produce." },
      { title: "Design system", body: "A reusable visual and component language, not one-off pages." },
      { title: "Engineering", body: "Server rendering, performance budgets, accessibility standards." },
      { title: "Measurement", body: "Analytics and conversion tracking from day one." },
    ],
    capabilities: [
      "Server-rendered, SEO-ready architecture",
      "Design systems and component libraries",
      "Accessibility and performance budgets",
      "CMS and editorial workflows",
      "Customer portals and gated areas",
      "Analytics and conversion instrumentation",
    ],
    integrations: ["Headless CMS", "Analytics", "CRMs", "Marketing platforms", "Cloud hosting / CDN"],
    workflow: ["Discovery", "Design system", "Build", "QA", "Launch", "Optimise"],
    outcomes: [
      { label: "Credibility", body: "The digital surface matches the quality of the business." },
      { label: "Performance", body: "Fast, accessible, and measurable by default." },
    ],
    useCases: ["Corporate sites", "Product marketing sites", "Customer portals", "Web applications"],
    faq: [{ q: "Can our marketing team edit content?", a: "Yes, where a CMS is in scope we design the editorial model with your team." }],
    demo: "pipeline",
  },
  {
    slug: "custom-ai-systems",
    name: "Custom AI Systems",
    short: "Build proprietary AI workflows and intelligent business infrastructure around specific enterprise requirements.",
    summary: "Bespoke AI infrastructure for problems that no off-the-shelf product solves.",
    category: "Software Engineering",
    problem: [
      "Generic AI tools do not understand the domain",
      "Sensitive data cannot be pushed into third-party products",
      "Existing AI pilots never reached production",
    ],
    solution:
      "Domain-specific AI systems: retrieval over your own data, evaluated model behaviour, human review where it matters, and production-grade deployment.",
    how: [
      { title: "Problem framing", body: "The decision or task the system must improve, and how success is measured." },
      { title: "Data and retrieval", body: "Your knowledge, structured and grounded for reliable use." },
      { title: "Evaluation", body: "Behaviour is tested against real cases before it goes live." },
      { title: "Production", body: "Deployment, monitoring, guardrails, and iteration." },
    ],
    capabilities: [
      "Retrieval-augmented knowledge systems",
      "Document and contract intelligence",
      "Domain-specific agents and tools",
      "Human-in-the-loop review workflows",
      "Evaluation harnesses and monitoring",
      "Private and on-infrastructure deployment options",
    ],
    integrations: ["Model providers", "Vector and relational databases", "Internal systems", "Identity providers"],
    workflow: ["Frame", "Ground", "Build", "Evaluate", "Deploy", "Monitor"],
    outcomes: [
      { label: "Reliability", body: "Behaviour is measured, not assumed." },
      { label: "Control", body: "Guardrails and review keep humans on critical decisions." },
    ],
    useCases: ["Knowledge assistants", "Document intelligence", "Internal copilots", "Domain-specific agents"],
    faq: [{ q: "Where does our data live?", a: "Data residency and access boundaries are defined in the architecture phase before any build." }],
    demo: "pipeline",
  },
];

export const serviceMap = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<
  string,
  Service
>;

export const solutions = [
  {
    slug: "sales",
    name: "Sales",
    body: "AI lead qualification, CRM automation, appointment booking.",
    services: ["ai-voice-agents", "crm-automation", "ai-chat-agents"] as ServiceSlug[],
  },
  {
    slug: "marketing",
    name: "Marketing",
    body: "AI-powered campaigns, lead capture, personalization.",
    services: ["ai-marketing-systems", "instagram-automation", "whatsapp-automation"] as ServiceSlug[],
  },
  {
    slug: "customer-support",
    name: "Customer Support",
    body: "AI chat, voice agents, automated support.",
    services: ["ai-chat-agents", "ai-voice-agents", "whatsapp-automation"] as ServiceSlug[],
  },
  {
    slug: "operations",
    name: "Operations",
    body: "Workflow automation and internal systems.",
    services: ["ai-automation", "custom-ai-systems", "custom-saas-development"] as ServiceSlug[],
  },
  {
    slug: "revenue-operations",
    name: "Revenue Operations",
    body: "Lead routing, follow-ups, CRM intelligence.",
    services: ["crm-automation", "ai-automation", "ai-marketing-systems"] as ServiceSlug[],
  },
  {
    slug: "custom-software",
    name: "Custom Software",
    body: "Enterprise platforms and SaaS development.",
    services: ["custom-saas-development", "enterprise-web-development", "custom-ai-systems"] as ServiceSlug[],
  },
];
