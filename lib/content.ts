export interface ProcessStep {
  badge: string;
  title: string;
  description: string;
  highlight?: string;
  badgeBg: string;
  badgeText: string;
  accentColor: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    badge: "KAVYA 1 OF 4",
    title: "Connect Systems & Data",
    description:
      "Connect relational databases, CRMs, ERPs, PDFs, and messaging channels. Our ingestion layer indexes, normalizes, and scopes permissions while your data stays in your cloud.",
    badgeBg: "#282C4A",
    badgeText: "#C7D2FE",
    accentColor: "#636AA6",
  },
  {
    badge: "KAVYA 2 OF 4",
    title: "Build SaaS & Agents",
    description:
      "Engineer multi-tenant SaaS platforms, tool-calling AI agents, and resilient API workflows with typed JSON contracts and ",
    highlight: "zero vendor lock-in.",
    badgeBg: "#163523",
    badgeText: "#A7F3D0",
    accentColor: "#2F6844",
  },
  {
    badge: "KAVYA 3 OF 4",
    title: "Validate + Monitor",
    description:
      "Automated schema checks, CI evaluation suites, and human approval queues verify every action in staging and production with full step-by-step latency and cost telemetry.",
    badgeBg: "#C7B29B",
    badgeText: "#111111",
    accentColor: "#C7B29B",
  },
  {
    badge: "KAVYA 4 OF 4",
    title: "Automate + Scale",
    description:
      "Real edge cases and operator reviews feed back into your evaluation benchmarks and prompts—making workflows more dependable as usage scales across teams.",
    badgeBg: "#7D6496",
    badgeText: "#111111",
    accentColor: "#8A6EA6",
  },
];

export const STACK_CARDS = [
  {
    id: "data",
    title: "Your Data & APIs",
    color: "#6D5A82",
    description:
      "Connect directly to PostgreSQL, CRMs, ERPs, Google Drive, Notion, and webhook streams through parameterized, permission-aware retrieval pipelines.",
  },
  {
    id: "cloud",
    title: "Your SaaS & Cloud",
    color: "#AA957D",
    description:
      "Ship custom multi-tenant SaaS platforms and internal portals on Vercel, AWS, GCP, or Azure with full repository, database, and billing ownership.",
  },
  {
    id: "models",
    title: "Your Models",
    color: "#6E8BA5",
    description:
      "Route across OpenAI, Anthropic, Gemini, or open-weight models through unified SDK gateways—switch models cleanly without rewriting business logic.",
  },
];

export const TRUST_CARDS = [
  {
    title: "Full-Stack SaaS Platforms",
    image: "/images/page-glass-studio.jpg",
    description:
      "Multi-tenant workspaces, role-based permissions, Stripe subscription billing, metered usage, admin dashboards, and embedded AI copilots engineered cleanly in Next.js and TypeScript.",
  },
  {
    title: "Autonomous AI Agents & Workflows",
    image: "/images/page-hero-night.jpg",
    description:
      "Goal-driven agents and durable automation pipelines with schema-validated tool calling, retries, and clean escalation into CRM, ERP, and support queues.",
  },
  {
    title: "Grounded RAG & Reliable Integration",
    image: "/images/page-laptop.jpg",
    description:
      "Hybrid vector + keyword search with inline source citations, access-control filtering, and full execution audit logs so you always know what your AI did and why.",
  },
];

export interface FlywheelStep {
  counter: string;
  label: string;
  accent: string;
  headline: string;
}

export const FLYWHEEL_STEPS: FlywheelStep[] = [
  {
    counter: "01  |  04",
    label: "PRODUCTION TELEMETRY",
    accent: "#7D6496",
    headline:
      "Every agent run, retrieval match, and API mutation is traced with clear latency and cost telemetry.",
  },
  {
    counter: "02  |  04",
    label: "HUMAN IN THE LOOP",
    accent: "#AA957D",
    headline:
      "Ambiguous cases pause for operator review and turn edge corrections into structured test datasets.",
  },
  {
    counter: "03  |  04",
    label: "EVAL-DRIVEN REFINEMENT",
    accent: "#193823",
    headline:
      "Prompts, retrieval weights, and schema rules are verified against real cases before every release.",
  },
  {
    counter: "04  |  04",
    label: "DEPENDABLE SCALE",
    accent: "#6E8BA5",
    headline:
      "Reliable automation earns team trust, unlocks higher workflow coverage, and compounds value.",
  },
];

export type DiffProviderKey = "kavya" | "nocode" | "scripts" | "wrappers";

export interface DiffCell {
  supported: boolean;
  note: string;
}

export interface DiffRow {
  capability: string;
  cells: Record<DiffProviderKey, DiffCell>;
}

export const DIFFERENTIATOR_COLUMNS: {
  key: DiffProviderKey;
  label: string;
  primary?: boolean;
}[] = [
  { key: "kavya", label: "Kavya AI Solution", primary: true },
  { key: "nocode", label: "No-Code Glue" },
  { key: "scripts", label: "Ad-Hoc Scripts" },
  { key: "wrappers", label: "Thin Prompt UI" },
];

export const DIFFERENTIATOR_ROWS: DiffRow[] = [
  {
    capability: "Full-stack SaaS & AI architecture",
    cells: {
      kavya: {
        supported: true,
        note: "Custom Next.js / Python platforms with multi-tenant workspaces, Stripe billing, RBAC, and embedded AI workflows.",
      },
      nocode: {
        supported: false,
        note: "No-code workflow builders cannot power custom multi-tenant SaaS products, relational schemas, or rich streaming UIs.",
      },
      scripts: {
        supported: true,
        note: "Possible internally, but connecting auth, billing, queues, and AI observability cleanly requires months of boilerplate.",
      },
      wrappers: {
        supported: false,
        note: "Thin chat widgets expose prompts without database schemas, team isolation, or transactional APIs.",
      },
    },
  },
  {
    capability: "Long-running deterministic agents",
    cells: {
      kavya: {
        supported: true,
        note: "Typed JSON tool contracts, idempotent background queues, retry safety, and explicit escalation gates.",
      },
      nocode: {
        supported: false,
        note: "Brittle multi-step zaps fail silently on API timeouts or unexpected LLM text formatting.",
      },
      scripts: {
        supported: true,
        note: "Often lacks queue durability, dead-letter recovery, and operator visibility into partial runs.",
      },
      wrappers: {
        supported: false,
        note: "Single-turn chat wrappers drop state on complex multi-step business workflows.",
      },
    },
  },
  {
    capability: "Hybrid RAG with strict permissions",
    cells: {
      kavya: {
        supported: true,
        note: "Combines pgvector semantic recall + BM25 lexical precision with user-scoped ACL filters and inline citations.",
      },
      nocode: {
        supported: false,
        note: "Generic file uploads frequently ignore document-level team permissions and scramble tables.",
      },
      scripts: {
        supported: true,
        note: "Basic vector similarity misses exact SKUs, policy codes, and permission boundaries.",
      },
      wrappers: {
        supported: false,
        note: "Black-box file assistants lack custom chunking pipelines or evaluation control.",
      },
    },
  },
  {
    capability: "100% repository & cloud ownership",
    cells: {
      kavya: {
        supported: true,
        note: "Clean Git repositories deployed inside your cloud with full source IP ownership and zero SaaS per-task lock-in.",
      },
      nocode: {
        supported: false,
        note: "Workflows remain locked inside proprietary vendor dashboards with rising per-execution fees.",
      },
      scripts: {
        supported: true,
        note: "Code is owned, though undocumented one-off scripts become hard for teams to maintain.",
      },
      wrappers: {
        supported: false,
        note: "Tied to external widget providers with minimal architectural flexibility.",
      },
    },
  },
  {
    capability: "Human-in-the-loop approval & traces",
    cells: {
      kavya: {
        supported: true,
        note: "Built-in confidence thresholds, operator review queues, and inspectable logs for every model decision.",
      },
      nocode: {
        supported: false,
        note: "Minimal execution traceability when automated triggers misfire downstream.",
      },
      scripts: {
        supported: false,
        note: "Usually requires building custom review UIs and trace storage later under pressure.",
      },
      wrappers: {
        supported: false,
        note: "No structured approval workflow for sensitive CRM, ERP, or financial writes.",
      },
    },
  },
];

export const SECURITY_BADGES = [
  "Private Cloud & VPC Deployment",
  "Role-Based Access Control (RBAC)",
  "Zero Training Data Retention",
  "Full Audit & Execution Traces",
];

export interface CapabilityShowcaseItem {
  id: string;
  tag: string;
  shortLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
  href: string;
  ctaLabel: string;
}

export const DELIVERY_SHOWCASE: CapabilityShowcaseItem[] = [
  {
    id: "saas",
    tag: "01 / SAAS PLATFORMS",
    shortLabel: "SaaS Platforms",
    title: "Multi-Tenant SaaS & Web Platforms",
    summary:
      "We architect complete B2B and B2C SaaS applications from schema design through production launch—combining workspace isolation, Stripe billing, role permissions, real-time analytics, and embedded AI copilots inside one maintainable Next.js & PostgreSQL codebase.",
    deliverables: [
      "Multi-tenant RBAC, SSO, and scoped API keys",
      "Subscriptions, tiered plans, and metered AI billing",
      "Admin panels, customer portals, and CI/CD pipelines",
    ],
    image: "/images/page-glass-studio.jpg",
    href: "/services/saas-platform-development",
    ctaLabel: "Explore SaaS Engineering",
  },
  {
    id: "agents",
    tag: "02 / AI AGENTS & AUTOMATION",
    shortLabel: "AI Agents & Ops",
    title: "Autonomous Agents & Workflow Automation",
    summary:
      "From inbound lead qualification and support resolution to multi-agent ERP reconciliation, we engineer deterministic automation pipelines that validate every schema, retry cleanly, and hand off ambiguous edge cases to human reviewers.",
    deliverables: [
      "Tool-calling agents wired to CRMs, ERPs, and webhooks",
      "Bounded multi-agent orchestration with durable queues",
      "Human approval flows and structured exception logs",
    ],
    image: "/images/page-collab-1.jpg",
    href: "/services/custom-ai-agents",
    ctaLabel: "Explore AI Agents",
  },
  {
    id: "rag",
    tag: "03 / RAG & INTEGRATIONS",
    shortLabel: "RAG & APIs",
    title: "Enterprise Knowledge, RAG & API Integration",
    summary:
      "Turn internal manuals, invoices, technical specs, and SQL warehouses into instant, citation-grounded knowledge assistants and structured document pipelines—connected cleanly across commercial or open-weight foundation models.",
    deliverables: [
      "Hybrid pgvector + BM25 search with inline citations",
      "Document extraction for PDFs, tables, and forms",
      "Multi-LLM gateways and legacy REST/GraphQL bridges",
    ],
    image: "/images/page-servers.jpg",
    href: "/services/retrieval-augmented-generation",
    ctaLabel: "Explore RAG Systems",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "SERVICES",
    links: [
      { label: "SaaS Platform Development", href: "/services/saas-platform-development" },
      { label: "Custom AI Agents", href: "/services/custom-ai-agents" },
      { label: "RAG & Knowledge Systems", href: "/services/retrieval-augmented-generation" },
      { label: "Workflow Automation", href: "/services/workflow-automation" },
    ],
  },
  {
    heading: "SOLUTIONS",
    links: [
      { label: "Business Process Automation", href: "/solutions/business-process-automation" },
      { label: "Sales & Lead Automation", href: "/solutions/sales-lead-automation" },
      { label: "AI Customer Support", href: "/solutions/ai-customer-support" },
      { label: "AI Business Systems", href: "/solutions/ai-powered-business-systems" },
    ],
  },
  {
    heading: "INDUSTRIES",
    links: [
      { label: "Technology & SaaS", href: "/industries/technology-saas" },
      { label: "Healthcare & Pharmacy", href: "/industries/healthcare-pharmacy" },
      { label: "E-commerce & Retail", href: "/industries/ecommerce-retail" },
      { label: "Professional Services", href: "/industries/professional-services" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About Us", href: "/company/about-us" },
      { label: "Our Approach", href: "/company/our-approach" },
      { label: "How We Work", href: "/company/how-we-work" },
      { label: "Partnerships", href: "/company/partnerships" },
      { label: "Careers", href: "/company/careers" },
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      { label: "Blog & Insights", href: "/resources/blog-insights" },
      { label: "AI Guides", href: "/resources/ai-guides" },
      { label: "Documentation", href: "/resources/documentation" },
      { label: "FAQs", href: "/resources/faqs" },
      { label: "Let's Talk", href: "/demo" },
    ],
  },
];
