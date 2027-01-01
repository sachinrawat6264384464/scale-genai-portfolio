import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import type { HeroVariantKind, HeroConfig } from "@/components/page-builder/HeroVariants";
import type { ThreeDStyle } from "@/components/page-builder/Hero3DVisual";
import type {
  ModularPageConfig,
  PageSectionBlock,
} from "@/components/page-builder/ModularPageRenderer";

type SectionKind = PageSectionBlock["kind"];

interface RouteRecipe {
  href: string;
  navbarTheme: "dark" | "light";
  heroVariant: HeroVariantKind;
  accentHex: string;
  heroImage?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  domainNoun: string;
  stack: string[];
  pillars: [string, string, string];
  metrics: [
    { value: string; label: string },
    { value: string; label: string },
    { value: string; label: string }
  ];
  sectionSequence: SectionKind[];
}

/**
 * Every single one of the 42 navbar routes uses a deliberately different
 * Hero architecture + Accent palette + Sequence of domain-relevant sections
 * and interactive widgets so no two sibling routes feel identical.
 */
const ROUTE_RECIPES: RouteRecipe[] = [
  // ── SERVICES: AI AGENTS & SYSTEMS (4 distinct architectures) ────────────
  {
    href: "/services/custom-ai-agents",
    navbarTheme: "dark",
    heroVariant: "centered-terminal",
    accentHex: "#60A5FA",
    eyebrow: "Services · AI Agents & Systems",
    title: "Custom AI Agents Built for Production Control.",
    subtitle:
      "Autonomous tool-calling agents engineered around strict TypeScript/Python contracts, isolated sandboxes, and real-time step verification.",
    ctaLabel: "Scope Custom Agent",
    domainNoun: "autonomous agent execution",
    stack: ["TypeScript", "Python", "Tool Schemas", "Postgres", "OpenTelemetry"],
    pillars: [
      "Deterministic JSON tool contracts with strict runtime validation",
      "Isolated execution wrappers protecting CRM, ERP, and billing APIs",
      "Full trace visibility across planning steps, latency, and escalations",
    ],
    metrics: [
      { value: "100%", label: "Schema-Validated Tool Calls" },
      { value: "<200ms", label: "Routing & Guardrail Latency" },
      { value: "24/7", label: "Audited Autonomous Runs" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "split-comparison",
      "metrics-banner",
      "accordion-specs",
      "motion-cta",
    ],
  },
  {
    href: "/services/multi-agent-systems",
    navbarTheme: "light",
    heroVariant: "rounded-photo-bleed",
    accentHex: "#A38F7A",
    heroImage: "/images/page-hero-night.jpg",
    eyebrow: "Services · AI Agents & Systems",
    title: "Coordinated Multi-Agent Topologies.",
    subtitle:
      "Specialist planner, retriever, executor, and verifier agents collaborating through typed handoffs and persistent shared memory.",
    ctaLabel: "Design Agent Topology",
    domainNoun: "multi-agent orchestration",
    stack: ["State Machines", "Redis / Postgres", "MCP Connectors", "Next.js"],
    pillars: [
      "Bounded supervisor-worker delegation preventing runaway agent loops",
      "Shared stateful scratchpads and conflict checks across parallel tasks",
      "Dedicated verifier agents auditing outputs prior to external writes",
    ],
    metrics: [
      { value: "Bounded", label: "Supervisor Loop Depth" },
      { value: "Parallel", label: "Specialist Task Execution" },
      { value: "Replayable", label: "State Transitions" },
    ],
    sectionSequence: [
      "taupe-cards",
      "architecture-loop",
      "alternating-showcase",
      "bento-capabilities",
      "inline-form",
    ],
  },
  {
    href: "/services/agentic-ai-solutions",
    navbarTheme: "dark",
    heroVariant: "split-3d-circuit",
    accentHex: "#8BA2B7",
    eyebrow: "Services · AI Agents & Systems",
    title: "Agentic AI Systems. Ready for Enterprise.",
    subtitle:
      "Modular agent architectures designed for real business bottlenecks—engineered with permissions, guardrails, and clean API integration.",
    ctaLabel: "Explore Agentic Modules",
    domainNoun: "agentic enterprise automation",
    stack: ["REST & GraphQL", "Webhook Workers", "Typed Outputs", "RBAC"],
    pillars: [
      "Event-driven intake triage and contextual decision routing",
      "Cross-system reconciliation across billing, support, and ops tools",
      "Human-in-the-loop review queues for high-impact state writes",
    ],
    metrics: [
      { value: "Typed", label: "Action Contracts" },
      { value: "Scoped", label: "Role Permissions" },
      { value: "Live", label: "Audit Telemetry" },
    ],
    sectionSequence: [
      "sticky-catalog",
      "walkthrough-stage",
      "statement-card",
      "inline-form",
    ],
  },
  {
    href: "/services/ai-assistants",
    navbarTheme: "dark",
    heroVariant: "interactive-split-canvas",
    accentHex: "#7DD3FC",
    eyebrow: "Services · AI Agents & Systems",
    title: "Operational AI Assistants Embedded in Your Stack.",
    subtitle:
      "Role-aware assistants wired directly into internal portals, CRMs, and operations consoles with instant citation grounding.",
    ctaLabel: "Try Live Walkthrough",
    domainNoun: "embedded operational assistants",
    stack: ["Next.js", "Streaming SSE", "pgvector", "OAuth RBAC", "Webhooks"],
    pillars: [
      "Unified conversational interface wired to live company databases",
      "Citation-backed answers with source deep-links and ACL filtering",
      "One-click draft approvals and background action triggers",
    ],
    metrics: [
      { value: "Role-Scoped", label: "Data Permissions" },
      { value: "Cited", label: "Source Verification" },
      { value: "Real-Time", label: "Streaming Responses" },
    ],
    sectionSequence: [
      "bento-capabilities",
      "interactive-chat-preview",
      "timeline-roadmap",
      "related-cards",
      "motion-cta",
    ],
  },

  // ── SERVICES: AI AUTOMATION (3 distinct architectures) ──────────────────
  {
    href: "/services/business-process-automation",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#3D5A52",
    eyebrow: "Services · AI Automation",
    title: "Resilient Business Process Automation.",
    subtitle:
      "Replace fragile manual handoffs with observable AI pipelines that classify requests, validate structured payloads, and sync downstream ERPs.",
    ctaLabel: "Scope Process Automation",
    domainNoun: "end-to-end process automation",
    stack: ["Durable Queues", "Python / Node", "PostgreSQL", "Webhook Sync"],
    pillars: [
      "Automated email, form, and webhook ingestion with typed validation",
      "Human exception queues instead of silent automation failures",
      "Idempotent synchronization into accounting, CRM, and fulfillment APIs",
    ],
    metrics: [
      { value: "Idempotent", label: "Safe Retry Engine" },
      { value: "Audited", label: "Every State Transition" },
      { value: "Zero-Drop", label: "Dead-Letter Queues" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "alternating-showcase",
      "accordion-specs",
      "motion-cta",
    ],
  },
  {
    href: "/services/workflow-automation",
    navbarTheme: "dark",
    heroVariant: "blueprint-grid",
    accentHex: "#7DD3FC",
    eyebrow: "Services · AI Automation",
    title: "Durable Event-Driven Workflow Automation.",
    subtitle:
      "Combine deterministic business rules with specialized LLM classification, extraction, and routing inside traceable queues.",
    ctaLabel: "Architect Your Workflows",
    domainNoun: "workflow orchestration",
    stack: ["Event Queues", "Webhook Bridges", "TypeScript", "Zod Schemas"],
    pillars: [
      "Trigger-to-action orchestration across messaging, sheets, and databases",
      "Deterministic validation gates between AI inference and API writes",
      "Automatic circuit breakers and alerting during upstream API outages",
    ],
    metrics: [
      { value: "Hybrid", label: "Rules + AI Routing" },
      { value: "Observable", label: "Step Tracing" },
      { value: "Modular", label: "Queue Workers" },
    ],
    sectionSequence: [
      "split-comparison",
      "sticky-catalog",
      "metrics-banner",
      "inline-form",
    ],
  },
  {
    href: "/services/intelligent-process-automation",
    navbarTheme: "light",
    heroVariant: "tactical-topography",
    accentHex: "#8299AE",
    heroImage: "/images/page-telemetry.jpg",
    eyebrow: "Services · AI Automation",
    title: "Intelligent Process Automation Engine",
    subtitle:
      "Move beyond brittle UI macros with context-aware pipelines handling unstructured attachments, policy logic, and verification.",
    ctaLabel: "Book IPA Assessment",
    domainNoun: "intelligent process pipelines",
    stack: ["Layout OCR", "LLM Extraction", "SQL Pipelines", "Audit Logs"],
    pillars: [
      "Unstructured PDF, email, and ticket normalization into clean tables",
      "Confidence thresholds with instant routing to human approvers",
      "Closed-loop execution metrics for cycle time and error reduction",
    ],
    metrics: [
      { value: "Zero-RPA", label: "UI Brittleness" },
      { value: "Gated", label: "Confidence Routing" },
      { value: "API-First", label: "Direct Sync" },
    ],
    sectionSequence: [
      "architecture-loop",
      "walkthrough-stage",
      "statement-card",
      "bento-capabilities",
      "motion-cta",
    ],
  },

  // ── SERVICES: RAG & KNOWLEDGE SYSTEMS (4 distinct architectures) ──────────
  {
    href: "/services/retrieval-augmented-generation",
    navbarTheme: "light",
    heroVariant: "tactical-topography",
    accentHex: "#8299AE",
    heroImage: "/images/page-telemetry.jpg",
    eyebrow: "Services · RAG & Knowledge Systems",
    title: "Production RAG & Knowledge Engine",
    subtitle:
      "Accurate, citation-grounded retrieval systems over internal documentation, policies, catalogs, and technical repositories.",
    ctaLabel: "Book RAG Review",
    domainNoun: "retrieval-augmented generation",
    stack: ["pgvector", "Hybrid BM25", "Rerankers", "ACL Filters", "Eval Harness"],
    pillars: [
      "Layout-aware chunking preserving tables, clauses, and hierarchy",
      "Hybrid lexical + vector retrieval fused with cross-encoder reranking",
      "Inline citation verification so every claim links to source passages",
    ],
    metrics: [
      { value: "100%", label: "Passage Citations" },
      { value: "ACL-First", label: "Permission Filtering" },
      { value: "Hybrid", label: "BM25 + Dense Search" },
    ],
    sectionSequence: [
      "interactive-rag-sandbox",
      "architecture-loop",
      "statement-card",
      "walkthrough-stage",
      "related-cards",
      "motion-cta",
    ],
  },
  {
    href: "/services/enterprise-knowledge-assistants",
    navbarTheme: "light",
    heroVariant: "bento-grid-mosaic",
    accentHex: "#1E293B",
    heroImage: "/images/page-collab-1.jpg",
    eyebrow: "Services · RAG & Knowledge Systems",
    title: "Permission-Safe Institutional Memory.",
    subtitle:
      "Unify scattered SOPs, engineering specs, contracts, and help centers into one instant knowledge assistant respecting team ACLs.",
    ctaLabel: "Scope Knowledge Hub",
    domainNoun: "enterprise knowledge search",
    stack: ["Incremental Sync", "Vector Index", "RBAC Mirroring", "Next.js UI"],
    pillars: [
      "Automated connectors for Notion, Drive, Confluence, and Git",
      "Document-level access control enforcement per user identity",
      "Freshness tracking so deprecated policies never surface in answers",
    ],
    metrics: [
      { value: "Real-Time", label: "Index Refresh" },
      { value: "Role-Safe", label: "Query Scoping" },
      { value: "Verified", label: "Inline Snippets" },
    ],
    sectionSequence: [
      "taupe-cards",
      "interactive-rag-sandbox",
      "split-comparison",
      "accordion-specs",
      "inline-form",
    ],
  },
  {
    href: "/services/semantic-hybrid-search",
    navbarTheme: "dark",
    heroVariant: "centered-terminal",
    accentHex: "#34D399",
    eyebrow: "Services · RAG & Knowledge Systems",
    title: "Precision Hybrid & Semantic Search.",
    subtitle:
      "Search pipelines built to resolve exact SKU codes, domain jargon, and broad natural-language intent in sub-150ms.",
    ctaLabel: "Tune Search Pipeline",
    domainNoun: "hybrid search infrastructure",
    stack: ["pgvector / Qdrant", "FTS / BM25", "Reranking", "Facet Filters"],
    pillars: [
      "Reciprocal rank fusion combining exact token hits with semantic embeddings",
      "Pre-filtered SQL metadata predicates for tenant, region, and status",
      "Automated recall@K evaluation harnesses before index rollout",
    ],
    metrics: [
      { value: "<150ms", label: "Query Latency Target" },
      { value: "Hybrid", label: "Lexical + Vector" },
      { value: "Evaluated", label: "Recall Benchmarks" },
    ],
    sectionSequence: [
      "interactive-rag-sandbox",
      "bento-capabilities",
      "timeline-roadmap",
      "motion-cta",
    ],
  },
  {
    href: "/services/document-intelligence",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#4F46E5",
    eyebrow: "Services · RAG & Knowledge Systems",
    title: "Structured Document Extraction at Scale.",
    subtitle:
      "Extract typed JSON from complex invoices, regulatory filings, onboarding packets, and scanned multi-page contracts.",
    ctaLabel: "Test Document Pipeline",
    domainNoun: "document parsing & validation",
    stack: ["Vision Models", "Table OCR", "Zod / Pydantic", "Review Workbench"],
    pillars: [
      "Multi-column PDF, nested table, and scanned attachment extraction",
      "Cross-field arithmetic and business-rule checks before DB writes",
      "Side-by-side confidence review queue for edge exceptions",
    ],
    metrics: [
      { value: "Typed", label: "JSON Output" },
      { value: "Cross-Checked", label: "Math & Rules" },
      { value: "Auditable", label: "Field Lineage" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "alternating-showcase",
      "metrics-banner",
      "accordion-specs",
      "inline-form",
    ],
  },

  // ── SERVICES: CUSTOM AI DEVELOPMENT (4 distinct architectures) ──────────
  {
    href: "/services/saas-platform-development",
    navbarTheme: "dark",
    heroVariant: "centered-terminal",
    accentHex: "#38BDF8",
    eyebrow: "Services · Custom AI Development",
    title: "Full-Stack SaaS Platform Engineering.",
    subtitle:
      "End-to-end multi-tenant SaaS products built from the ground up—complete with workspace isolation, Stripe billing, RBAC auth, metered AI usage, and admin consoles.",
    ctaLabel: "Scope Your SaaS Build",
    domainNoun: "multi-tenant SaaS platform development",
    stack: ["Next.js", "TypeScript", "PostgreSQL RLS", "Stripe Billing", "Redis"],
    pillars: [
      "Multi-tenant workspace & organization isolation with role-based permissions",
      "Automated subscription tiers, usage metering, Stripe webhooks & customer portals",
      "Embedded AI copilots, background job workers, API keys, and clean repo ownership",
    ],
    metrics: [
      { value: "Multi-Tenant", label: "Workspace Isolation" },
      { value: "Billing-Ready", label: "Metered & Subscriptions" },
      { value: "100%", label: "Full Codebase IP" },
    ],
    sectionSequence: [
      "bento-capabilities",
      "interactive-pipeline",
      "split-comparison",
      "timeline-roadmap",
      "accordion-specs",
      "inline-form",
    ],
  },
  {
    href: "/services/custom-ai-applications",
    navbarTheme: "light",
    heroVariant: "bento-grid-mosaic",
    accentHex: "#0F172A",
    heroImage: "/images/page-collab-2.jpg",
    eyebrow: "Services · Custom AI Development",
    title: "Custom AI Software Engineered to Own.",
    subtitle:
      "Full-stack AI web platforms and background worker systems tailored cleanly around your proprietary workflows and cloud.",
    ctaLabel: "Start Custom Build",
    domainNoun: "custom AI product engineering",
    stack: ["Next.js", "TypeScript", "Python / FastAPI", "PostgreSQL", "Vercel"],
    pillars: [
      "Clean App Router frontends paired with resilient Python or Node backends",
      "Streaming UI states, optimistic actions, and human review consoles",
      "Complete Git repository ownership and CI/CD test pipelines",
    ],
    metrics: [
      { value: "100%", label: "Client IP Ownership" },
      { value: "Streaming", label: "Responsive UX" },
      { value: "Tested", label: "CI/CD Pipelines" },
    ],
    sectionSequence: [
      "timeline-roadmap",
      "bento-capabilities",
      "alternating-showcase",
      "statement-card",
      "motion-cta",
    ],
  },
  {
    href: "/services/ai-powered-web-applications",
    navbarTheme: "dark",
    heroVariant: "split-3d-circuit",
    accentHex: "#8BA2B7",
    eyebrow: "Services · Custom AI Development",
    title: "AI-Native Web Applications & Copilots.",
    subtitle:
      "Interactive SaaS products and internal web portals where generative interfaces, live telemetry, and structured workflows operate as one.",
    ctaLabel: "Scope Web Platform",
    domainNoun: "generative web platforms",
    stack: ["React / Next.js", "Tailwind CSS", "Streaming SSE", "Relational DB"],
    pillars: [
      "Generative UI components rendering structured cards, tables, and charts",
      "Low-latency streaming responses with resumable task state",
      "Multi-tenant workspace isolation, role permissions, and metering",
    ],
    metrics: [
      { value: "App Router", label: "Modern Stack" },
      { value: "Multi-Tenant", label: "Clean Isolation" },
      { value: "Metered", label: "Usage Telemetry" },
    ],
    sectionSequence: [
      "interactive-chat-preview",
      "sticky-catalog",
      "split-comparison",
      "inline-form",
    ],
  },
  {
    href: "/services/backend-api-development",
    navbarTheme: "dark",
    heroVariant: "blueprint-grid",
    accentHex: "#A78BFA",
    eyebrow: "Services · Custom AI Development",
    title: "High-Throughput AI Backend & API Systems.",
    subtitle:
      "Resilient API gateways, durable job queues, multi-model routers, and observability pipelines built for demanding production loads.",
    ctaLabel: "Review Backend Architecture",
    domainNoun: "AI backend infrastructure",
    stack: ["FastAPI / Node", "Redis Queues", "Postgres", "Docker", "OpenAPI"],
    pillars: [
      "Multi-provider LLM gateways with automatic failover and cost tracking",
      "Durable background workers for long-running agent and ingestion jobs",
      "Typed OpenAPI specs, integration tests, and structured telemetry",
    ],
    metrics: [
      { value: "Multi-LLM", label: "Failover Routing" },
      { value: "Async", label: "Durable Workers" },
      { value: "Typed", label: "OpenAPI Contracts" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "metrics-banner",
      "architecture-loop",
      "accordion-specs",
      "motion-cta",
    ],
  },

  // ── SERVICES: AI CHATBOTS & ASSISTANTS (3 distinct architectures) ───────
  {
    href: "/services/customer-support-chatbots",
    navbarTheme: "dark",
    heroVariant: "interactive-split-canvas",
    accentHex: "#A38F7A",
    eyebrow: "Services · AI Chatbots & Assistants",
    title: "Support Agents That Verify and Resolve.",
    subtitle:
      "Policy-grounded support systems wired into live order data, ticketing queues, and escalation handoffs—not canned FAQ trees.",
    ctaLabel: "Build Support System",
    domainNoun: "automated customer support",
    stack: ["Helpdesk APIs", "Policy RAG", "Action Guards", "Web / Messaging"],
    pillars: [
      "Direct lookups against ticketing, shipping, and account state",
      "Strict brand tone and refund/policy boundary enforcement",
      "Full structured conversation summary passed on human handoff",
    ],
    metrics: [
      { value: "Instant", label: "First Response" },
      { value: "Grounded", label: "Policy Checks" },
      { value: "Warm", label: "Human Escalation" },
    ],
    sectionSequence: [
      "interactive-chat-preview",
      "taupe-cards",
      "split-comparison",
      "metrics-banner",
      "motion-cta",
    ],
  },
  {
    href: "/services/conversational-ai",
    navbarTheme: "light",
    heroVariant: "rounded-photo-bleed",
    accentHex: "#3B5B8C",
    heroImage: "/images/page-collab-1.jpg",
    eyebrow: "Services · AI Chatbots & Assistants",
    title: "Stateful Conversational AI Across Channels.",
    subtitle:
      "Context-retaining dialogue systems deployed across web portals, messaging channels, and operational workflows with slot verification.",
    ctaLabel: "Explore Channel Flows",
    domainNoun: "multi-channel conversational flows",
    stack: ["State Machines", "Messaging Webhooks", "Typed Intents", "Memory"],
    pillars: [
      "Multi-turn state tracking across web chat, WhatsApp, and internal tools",
      "Targeted clarification loops instead of guessing missing parameters",
      "Real-time webhook triggers for booking, quoting, and status updates",
    ],
    metrics: [
      { value: "Stateful", label: "Multi-Turn Memory" },
      { value: "Omnichannel", label: "Unified Core" },
      { value: "Verified", label: "Slot Checks" },
    ],
    sectionSequence: [
      "interactive-chat-preview",
      "alternating-showcase",
      "bento-capabilities",
      "inline-form",
    ],
  },
  {
    href: "/services/internal-ai-assistants",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#1E3A5F",
    eyebrow: "Services · AI Chatbots & Assistants",
    title: "Secure Internal Copilots for Every Team.",
    subtitle:
      "Give operations, finance, sales, and engineering one governed workspace to query records, synthesize briefs, and trigger workflows.",
    ctaLabel: "Plan Internal Copilot",
    domainNoun: "internal team copilots",
    stack: ["Slack / Web UI", "SSO / RBAC", "SQL Read-Only", "MCP Tools"],
    pillars: [
      "Read and write connectors strictly honoring employee OAuth scopes",
      "Department workflows for ops triage, contract review, and reporting",
      "Centralized token governance, cost telemetry, and audit logs",
    ],
    metrics: [
      { value: "Zero-Leak", label: "ACL Enforcement" },
      { value: "Governed", label: "Model Routing" },
      { value: "Actionable", label: "Tool Connectors" },
    ],
    sectionSequence: [
      "architecture-loop",
      "walkthrough-stage",
      "accordion-specs",
      "motion-cta",
    ],
  },

  // ── SERVICES: AI INTEGRATION (3 distinct architectures) ─────────────────
  {
    href: "/services/llm-integration",
    navbarTheme: "dark",
    heroVariant: "centered-terminal",
    accentHex: "#F59E0B",
    eyebrow: "Services · AI Integration",
    title: "Production LLM Gateway & SDK Integration.",
    subtitle:
      "Embed commercial and open-weight foundation models into existing applications with unified routing, caching, and CI evaluations.",
    ctaLabel: "Integrate LLMs Cleanly",
    domainNoun: "LLM routing & reliability",
    stack: ["AI Gateway", "Multi-Provider SDK", "Eval Suite", "Telemetry"],
    pillars: [
      "Unified SDK layer supporting seamless fallback across providers",
      "Prompt version control tied to automated CI regression evals",
      "Semantic caching and per-tenant token budget enforcement",
    ],
    metrics: [
      { value: "Multi-Model", label: "Failover Gateway" },
      { value: "CI-Gated", label: "Prompt Evals" },
      { value: "Metered", label: "Budget Controls" },
    ],
    sectionSequence: [
      "split-comparison",
      "bento-capabilities",
      "sticky-catalog",
      "inline-form",
    ],
  },
  {
    href: "/services/third-party-api-integration",
    navbarTheme: "dark",
    heroVariant: "blueprint-grid",
    accentHex: "#38BDF8",
    eyebrow: "Services · AI Integration",
    title: "Resilient Third-Party API & Tool Bridges.",
    subtitle:
      "Connect AI agents safely to CRMs, ERPs, payment systems, and legacy REST/SOAP endpoints with retries and schema validation.",
    ctaLabel: "Map Your Integrations",
    domainNoun: "API bridge engineering",
    stack: ["REST / GraphQL", "Webhooks", "OAuth2 Vault", "Circuit Breakers"],
    pillars: [
      "Typed adapter layers shielding downstream APIs from malformed arguments",
      "HMAC signature verification, OAuth refresh, and exponential backoff",
      "Dry-run staging previews before mutating production records",
    ],
    metrics: [
      { value: "Typed", label: "Safe Wrappers" },
      { value: "Queued", label: "Rate-Limit Protection" },
      { value: "Audited", label: "Outbound Payloads" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "architecture-loop",
      "accordion-specs",
      "motion-cta",
    ],
  },
  {
    href: "/services/database-ai-integration",
    navbarTheme: "light",
    heroVariant: "tactical-topography",
    accentHex: "#3D5A52",
    heroImage: "/images/page-telemetry.jpg",
    eyebrow: "Services · AI Integration",
    title: "Database & Vector Sync Infrastructure",
    subtitle:
      "Bridge PostgreSQL, data warehouses, and pgvector indexes so AI systems reason over fresh relational state and unstructured context.",
    ctaLabel: "Connect Your Data Layer",
    domainNoun: "database & vector synchronization",
    stack: ["PostgreSQL", "pgvector", "Read Replicas", "CDC Sync", "SQL Guards"],
    pillars: [
      "Permission-scoped natural language to parameterized SQL templates",
      "Automated embedding pipelines synced via change-data-capture",
      "Read-replica query routing with strict row limits and timeouts",
    ],
    metrics: [
      { value: "Parameterized", label: "SQL Security" },
      { value: "Live Sync", label: "CDC Indexing" },
      { value: "Row-Scoped", label: "Tenant Isolation" },
    ],
    sectionSequence: [
      "interactive-rag-sandbox",
      "taupe-cards",
      "metrics-banner",
      "related-cards",
      "motion-cta",
    ],
  },

  // ── SOLUTIONS (6 distinct architectures) ─────────────────────────────────
  {
    href: "/solutions/business-process-automation",
    navbarTheme: "light",
    heroVariant: "bento-grid-mosaic",
    accentHex: "#1E293B",
    heroImage: "/images/page-laptop.jpg",
    eyebrow: "Solutions · Operational Automation",
    title: "End-to-End Business Operations Automation.",
    subtitle:
      "Eliminate manual copy-paste triage across inboxes, spreadsheets, approvals, and ERP databases with observable AI workflows.",
    ctaLabel: "Book Operations Demo",
    domainNoun: "cross-team operational automation",
    stack: ["Durable Queues", "OCR + LLMs", "ERP APIs", "Approval UI"],
    pillars: [
      "Automated classification and normalization of incoming operational tickets",
      "Validation against master vendor, SKU, and customer tables",
      "One-click exception approvals with complete step audit trails",
    ],
    metrics: [
      { value: "End-to-End", label: "Trigger to Write" },
      { value: "Human-Gated", label: "Exception Handling" },
      { value: "Audited", label: "Full History" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "taupe-cards",
      "walkthrough-stage",
      "motion-cta",
    ],
  },
  {
    href: "/solutions/sales-lead-automation",
    navbarTheme: "dark",
    heroVariant: "interactive-split-canvas",
    accentHex: "#34D399",
    eyebrow: "Solutions · Revenue Systems",
    title: "Intelligent Sales & Lead Qualification Systems.",
    subtitle:
      "Enrich inbound inquiries in seconds, route priority accounts accurately, and draft tailored responses synced cleanly with your CRM.",
    ctaLabel: "Automate Sales Ops",
    domainNoun: "lead triage & CRM automation",
    stack: ["CRM Webhooks", "Enrichment APIs", "Scoring Engine", "Calendar Sync"],
    pillars: [
      "Instant inbound qualification scored against structured territory rules",
      "Drafted follow-ups grounded strictly in real product documentation",
      "Deduplicated two-way sync across CRM stages and activity logs",
    ],
    metrics: [
      { value: "<60s", label: "Qualification Routing" },
      { value: "Clean", label: "Zero CRM Duplicates" },
      { value: "Grounded", label: "Outreach Drafts" },
    ],
    sectionSequence: [
      "split-comparison",
      "bento-capabilities",
      "timeline-roadmap",
      "inline-form",
    ],
  },
  {
    href: "/solutions/ai-customer-support",
    navbarTheme: "light",
    heroVariant: "rounded-photo-bleed",
    accentHex: "#8BA2B7",
    heroImage: "/images/page-collab-2.jpg",
    eyebrow: "Solutions · Customer Operations",
    title: "Autonomous Resolution With Seamless Escalation.",
    subtitle:
      "Deliver fast, accurate resolutions connected to live order status, policy manuals, and billing rules without hallucinated promises.",
    ctaLabel: "Explore Support Architecture",
    domainNoun: "customer support operations",
    stack: ["Helpdesk Sync", "Policy RAG", "Guardrails", "Analytics"],
    pillars: [
      "Authenticated lookup of entitlements, orders, and account history",
      "Configurable refund, SLA, and escalation boundaries per queue",
      "Structured QA summaries generated automatically at ticket close",
    ],
    metrics: [
      { value: "24/7", label: "Availability" },
      { value: "Grounded", label: "Policy Verification" },
      { value: "Zero-Drop", label: "Handoff Context" },
    ],
    sectionSequence: [
      "interactive-chat-preview",
      "architecture-loop",
      "statement-card",
      "motion-cta",
    ],
  },
  {
    href: "/solutions/enterprise-knowledge-assistant",
    navbarTheme: "dark",
    heroVariant: "split-3d-circuit",
    accentHex: "#7DD3FC",
    eyebrow: "Solutions · Knowledge Systems",
    title: "Unified Enterprise Knowledge Assistant.",
    subtitle:
      "Give every department instant, citation-verified answers across internal wikis, PDFs, contracts, and engineering repositories.",
    ctaLabel: "Deploy Knowledge System",
    domainNoun: "organizational search & Q&A",
    stack: ["Hybrid Search", "Document Parsers", "RBAC ACLs", "Web Console"],
    pillars: [
      "Unified retrieval across wikis, spreadsheets, PDFs, and tickets",
      "Inline citations jumping straight to verified source paragraphs",
      "Permission inheritance keeping restricted records isolated",
    ],
    metrics: [
      { value: "Cited", label: "Every Response" },
      { value: "Scoped", label: "User Permissions" },
      { value: "Synced", label: "Live Connectors" },
    ],
    sectionSequence: [
      "interactive-rag-sandbox",
      "sticky-catalog",
      "accordion-specs",
      "inline-form",
    ],
  },
  {
    href: "/solutions/document-processing-automation",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#A38F7A",
    eyebrow: "Solutions · Document Pipelines",
    title: "High-Precision Document Processing Pipelines.",
    subtitle:
      "Convert multi-format invoices, intake packets, and scanned tables into validated database records with human exception checks.",
    ctaLabel: "Scope Document Automation",
    domainNoun: "document extraction automation",
    stack: ["Multimodal OCR", "Zod / Pydantic", "Verification UI", "Webhooks"],
    pillars: [
      "Multi-layout PDF parsing across varying supplier and client templates",
      "Deterministic line-item totals and tax checks prior to commit",
      "Side-by-side reviewer UI flagging low-confidence fields",
    ],
    metrics: [
      { value: "Typed", label: "JSON Extraction" },
      { value: "Verified", label: "Rule Checks" },
      { value: "Flagged", label: "Edge Exceptions" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "alternating-showcase",
      "metrics-banner",
      "related-cards",
      "motion-cta",
    ],
  },
  {
    href: "/solutions/ai-powered-business-systems",
    navbarTheme: "dark",
    heroVariant: "blueprint-grid",
    accentHex: "#8BA2B7",
    eyebrow: "Solutions · Core Software",
    title: "Bespoke AI-Powered Business Platforms.",
    subtitle:
      "Replace fragmented spreadsheets and glue scripts with unified full-stack software embedding agents, search, and audit trails.",
    ctaLabel: "Architect Your Platform",
    domainNoun: "bespoke operational platforms",
    stack: ["Next.js", "PostgreSQL", "AI Workers", "RBAC", "REST APIs"],
    pillars: [
      "Role-based web applications with embedded copilots and triage queues",
      "Unified relational ledger tracking human actions and AI outputs",
      "Maintainable modular codebase ready for internal engineering teams",
    ],
    metrics: [
      { value: "Custom", label: "Workflow Fit" },
      { value: "Unified", label: "Data + AI Core" },
      { value: "Owned", label: "Clean Source" },
    ],
    sectionSequence: [
      "bento-capabilities",
      "timeline-roadmap",
      "walkthrough-stage",
      "inline-form",
    ],
  },

  // ── INDUSTRIES (5 completely different sector designs) ──────────────────
  {
    href: "/industries/healthcare-pharmacy",
    navbarTheme: "light",
    heroVariant: "tactical-topography",
    accentHex: "#0F766E",
    heroImage: "/images/page-telemetry.jpg",
    eyebrow: "Industries · Healthcare & Pharmacy",
    title: "Privacy-First Healthcare & Pharmacy AI",
    subtitle:
      "Isolated intake document parsing, formulary-grounded lookup assistants, and verifiable operational automation built with strict data boundaries.",
    ctaLabel: "Discuss Healthcare Scope",
    domainNoun: "healthcare operational systems",
    stack: ["Isolated VPC", "Zero-Retention API", "OCR Parsing", "RBAC"],
    pillars: [
      "Structured extraction from referral packets, lab PDFs, and intake forms",
      "Pharmacy inventory & policy lookup constrained strictly to approved docs",
      "Zero external model training exposure and full access logging",
    ],
    metrics: [
      { value: "Isolated", label: "Data Boundaries" },
      { value: "Zero-Retention", label: "Model Inference" },
      { value: "Verified", label: "Formulary RAG" },
    ],
    sectionSequence: [
      "architecture-loop",
      "interactive-rag-sandbox",
      "statement-card",
      "accordion-specs",
      "motion-cta",
    ],
  },
  {
    href: "/industries/ecommerce-retail",
    navbarTheme: "dark",
    heroVariant: "interactive-split-canvas",
    accentHex: "#F59E0B",
    eyebrow: "Industries · E-Commerce & Retail",
    title: "Intelligent Commerce Discovery & Post-Purchase AI.",
    subtitle:
      "Hybrid catalog search that converts natural intent, order-aware support automation, and clean multi-channel SKU normalization.",
    ctaLabel: "Scale Retail Systems",
    domainNoun: "retail & catalog intelligence",
    stack: ["Storefront APIs", "Vector Catalog", "Order Lookup", "Sync Pipes"],
    pillars: [
      "Semantic product search handling sizing, compatibility, and attributes",
      "Support assistants wired directly to tracking, returns, and exchanges",
      "Automated catalog tagging and missing-attribute normalization",
    ],
    metrics: [
      { value: "Live", label: "Order Context" },
      { value: "Hybrid", label: "Catalog Search" },
      { value: "Automated", label: "SKU Enrichment" },
    ],
    sectionSequence: [
      "interactive-chat-preview",
      "bento-capabilities",
      "taupe-cards",
      "inline-form",
    ],
  },
  {
    href: "/industries/technology-saas",
    navbarTheme: "dark",
    heroVariant: "centered-terminal",
    accentHex: "#60A5FA",
    eyebrow: "Industries · Technology & SaaS",
    title: "Ship Production AI Capabilities Inside Your SaaS.",
    subtitle:
      "Multi-tenant copilots, workspace-isolated vector search, and agentic workflow automation built natively into modern B2B products.",
    ctaLabel: "Scope SaaS Integration",
    domainNoun: "multi-tenant SaaS AI",
    stack: ["Next.js / React", "Tenant Vector DB", "Streaming UX", "CI Evals"],
    pillars: [
      "Strict workspace-level tenant isolation across embeddings and caches",
      "Embedded action copilots wired cleanly to your existing backend APIs",
      "CI evaluation harnesses preventing silent accuracy regressions",
    ],
    metrics: [
      { value: "Tenant-Safe", label: "Workspace Isolation" },
      { value: "Eval-Gated", label: "Releases" },
      { value: "Streaming", label: "Native UI" },
    ],
    sectionSequence: [
      "split-comparison",
      "sticky-catalog",
      "walkthrough-stage",
      "motion-cta",
    ],
  },
  {
    href: "/industries/professional-services",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#3B5B8C",
    eyebrow: "Industries · Professional Services",
    title: "Matter Knowledge & Review Systems for Firms.",
    subtitle:
      "Accelerate proposal assembly, obligation checking, and precedent discovery with clause-level citations and strict workspace boundaries.",
    ctaLabel: "Explore Firm Systems",
    domainNoun: "firm knowledge workflows",
    stack: ["Clause RAG", "Structured Diffs", "Matter Permissions", "Audit Logs"],
    pillars: [
      "Clause comparison and obligation extraction across client agreements",
      "Citation-grounded precedent search across anonymized project history",
      "Automated client intake, scoping briefs, and review checklists",
    ],
    metrics: [
      { value: "Cited", label: "Clause Precision" },
      { value: "Matter-Scoped", label: "Permissions" },
      { value: "Consistent", label: "QA Checklists" },
    ],
    sectionSequence: [
      "interactive-rag-sandbox",
      "alternating-showcase",
      "timeline-roadmap",
      "inline-form",
    ],
  },
  {
    href: "/industries/education",
    navbarTheme: "light",
    heroVariant: "bento-grid-mosaic",
    accentHex: "#4F46E5",
    heroImage: "/images/page-collab-1.jpg",
    eyebrow: "Industries · Education & EdTech",
    title: "Syllabus-Locked Learning & Admissions Systems.",
    subtitle:
      "Grounded study assistants restricted strictly to approved course materials alongside automated student admissions workflows.",
    ctaLabel: "Scope EdTech Platform",
    domainNoun: "grounded educational systems",
    stack: ["Curriculum RAG", "Safety Guards", "LMS Webhooks", "Telemetry"],
    pillars: [
      "Assistants constrained strictly to verified textbooks and syllabi",
      "Automated admissions triage, transcript parsing, and FAQ handling",
      "Configurable pedagogical guardrails guiding step-by-step reasoning",
    ],
    metrics: [
      { value: "Syllabus-Only", label: "Strict Grounding" },
      { value: "Safe-Mode", label: "Content Guardrails" },
      { value: "LMS-Ready", label: "API Sync" },
    ],
    sectionSequence: [
      "taupe-cards",
      "interactive-chat-preview",
      "metrics-banner",
      "motion-cta",
    ],
  },

  // ── RESOURCES (6 distinct editorial/knowledge architectures) ─────────────
  {
    href: "/resources/blog-insights",
    navbarTheme: "light",
    heroVariant: "bento-grid-mosaic",
    accentHex: "#111111",
    heroImage: "/images/page-laptop.jpg",
    eyebrow: "Resources · Engineering Blog & Insights",
    title: "Field Notes on Production AI Architecture.",
    subtitle:
      "Practical engineering perspectives on deterministic agent orchestration, hybrid RAG tuning, and reliable business automation.",
    ctaLabel: "Discuss an Architecture Topic",
    domainNoun: "engineering field notes",
    stack: ["Agent Patterns", "Hybrid RAG", "Observability", "System Design"],
    pillars: [
      "Why typed boundaries outperform fragile prompt-chaining alone",
      "Designing practical human escalation lanes into automated workflows",
      "Managing token cost and tail latency with multi-provider routing",
    ],
    metrics: [
      { value: "Systems", label: "First Focus" },
      { value: "Zero-Hype", label: "Practical Guides" },
      { value: "Code-Level", label: "Architecture Notes" },
    ],
    sectionSequence: [
      "sticky-catalog",
      "statement-card",
      "related-cards",
      "motion-cta",
    ],
  },
  {
    href: "/resources/ai-guides",
    navbarTheme: "dark",
    heroVariant: "blueprint-grid",
    accentHex: "#34D399",
    eyebrow: "Resources · Implementation Playbooks",
    title: "Practical AI Implementation Playbooks.",
    subtitle:
      "Structured decision frameworks helping technical teams pick the right agent, RAG, and workflow patterns for each workload.",
    ctaLabel: "Request Playbook Session",
    domainNoun: "implementation playbooks",
    stack: ["Decision Trees", "RAG Tuning", "Agent Topologies", "Eval Setup"],
    pillars: [
      "When to pick fixed DAG workflows versus bounded autonomous loops",
      "Chunking benchmarks for complex tables, PDFs, and policy manuals",
      "Building realistic regression eval suites early in delivery",
    ],
    metrics: [
      { value: "Clear", label: "Pattern Matrix" },
      { value: "Actionable", label: "System Specs" },
      { value: "Modern", label: "Stack Coverage" },
    ],
    sectionSequence: [
      "split-comparison",
      "timeline-roadmap",
      "accordion-specs",
      "inline-form",
    ],
  },
  {
    href: "/resources/case-studies",
    navbarTheme: "light",
    heroVariant: "rounded-photo-bleed",
    accentHex: "#A38F7A",
    heroImage: "/images/page-collab-2.jpg",
    eyebrow: "Resources · Reference Blueprints",
    title: "Architectural Blueprints Across Key Workloads.",
    subtitle:
      "Reference system topologies illustrating how agents, hybrid search, validation gates, and ERP connectors compose cleanly.",
    ctaLabel: "Walk Through a Blueprint",
    domainNoun: "reference architecture blueprints",
    stack: ["Topology Maps", "Validation Gates", "Telemetry", "API Connectors"],
    pillars: [
      "Intake classification + ERP verification automation topologies",
      "Role-aware internal knowledge assistant pipeline architectures",
      "Multi-step document validation and exception workbench layouts",
    ],
    metrics: [
      { value: "End-to-End", label: "System Topologies" },
      { value: "Transparent", label: "Trade-Off Analysis" },
      { value: "Modular", label: "Design Patterns" },
    ],
    sectionSequence: [
      "alternating-showcase",
      "walkthrough-stage",
      "bento-capabilities",
      "motion-cta",
    ],
  },
  {
    href: "/resources/technical-articles",
    navbarTheme: "dark",
    heroVariant: "centered-terminal",
    accentHex: "#38BDF8",
    eyebrow: "Resources · Technical Deep Dives",
    title: "Deep Dives Into Agent & Retrieval Mechanics.",
    subtitle:
      "Architectural breakdowns covering schema-enforced tool calls, reciprocal rank fusion, streaming UI states, and SQL safety.",
    ctaLabel: "Connect With Engineering",
    domainNoun: "technical architecture articles",
    stack: ["TypeScript", "Python", "PostgreSQL", "OpenTelemetry"],
    pillars: [
      "Idempotent mutation tokens preventing duplicate API writes",
      "Hybrid BM25 + vector fusion with latency-budgeted reranking",
      "Compacting long multi-turn state without losing critical facts",
    ],
    metrics: [
      { value: "Code-First", label: "Walkthroughs" },
      { value: "Failure-Aware", label: "Pattern Design" },
      { value: "Direct", label: "Engineer Notes" },
    ],
    sectionSequence: [
      "interactive-pipeline",
      "interactive-rag-sandbox",
      "related-cards",
      "motion-cta",
    ],
  },
  {
    href: "/resources/documentation",
    navbarTheme: "light",
    heroVariant: "tactical-topography",
    accentHex: "#3B5B8C",
    heroImage: "/images/page-telemetry.jpg",
    eyebrow: "Resources · Engineering Documentation",
    title: "Integration & Handover Standards",
    subtitle:
      "How every Kavya AI Solution system is documented with OpenAPI schemas, webhook verification specs, and operator runbooks.",
    ctaLabel: "Request Sample Docs",
    domainNoun: "API & runbook documentation",
    stack: ["OpenAPI 3.1", "Webhook HMAC", "Runbooks", "CI/CD Manifests"],
    pillars: [
      "Complete endpoint contracts and retry/backoff specifications",
      "Environment variable manifests and scoped secret checklists",
      "Operator playbooks for log tracing, alerts, and key rotation",
    ],
    metrics: [
      { value: "OpenAPI", label: "Typed Contracts" },
      { value: "Runbooks", label: "Team Handover" },
      { value: "Testable", label: "Staging Parity" },
    ],
    sectionSequence: [
      "accordion-specs",
      "architecture-loop",
      "walkthrough-stage",
      "inline-form",
    ],
  },
  {
    href: "/resources/faqs",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#1E293B",
    eyebrow: "Resources · Frequently Asked Questions",
    title: "Clear Answers on Delivery, Cloud & Ownership.",
    subtitle:
      "Direct answers on codebase IP ownership, private cloud deployment, model flexibility, security boundaries, and maintenance.",
    ctaLabel: "Ask a Specific Question",
    domainNoun: "engagement & technical FAQs",
    stack: ["Your Cloud", "100% IP Ownership", "Model Agnostic", "Clean Repos"],
    pillars: [
      "You keep 100% ownership of source repositories, prompts, and indexes",
      "Deployable cleanly inside your AWS, GCP, Azure, or Vercel stack",
      "Model-agnostic gateways supporting Frontier commercial and open models",
    ],
    metrics: [
      { value: "100%", label: "Code Ownership" },
      { value: "Private", label: "Data Isolation" },
      { value: "Clear", label: "Milestone Cadence" },
    ],
    sectionSequence: [
      "accordion-specs",
      "taupe-cards",
      "inline-form",
    ],
  },

  // ── COMPANY (5 completely distinct identity/process layouts) ──────────────
  {
    href: "/company/about-us",
    navbarTheme: "light",
    heroVariant: "rounded-photo-bleed",
    accentHex: "#111111",
    heroImage: "/images/page-hero-night.jpg",
    eyebrow: "Company · Kavya AI Solution",
    title: "Innovate. Automate. Grow.",
    subtitle:
      "We are an AI Systems & Automation company engineering dependable agents, grounded RAG software, and bespoke business platforms.",
    ctaLabel: "Start a Conversation",
    domainNoun: "AI systems engineering",
    stack: ["AI Agents", "RAG Search", "Automation", "Custom Software"],
    pillars: [
      "Full-stack engineering spanning product UX, APIs, and data pipelines",
      "Focused on measurable operational reliability over fragile demos",
      "Clean, maintainable repositories designed for long-term ownership",
    ],
    metrics: [
      { value: "Production", label: "First Mindset" },
      { value: "Full-Stack", label: "Engineering Craft" },
      { value: "Maintainable", label: "Clean Architecture" },
    ],
    sectionSequence: [
      "bento-capabilities",
      "statement-card",
      "architecture-loop",
      "related-cards",
      "motion-cta",
    ],
  },
  {
    href: "/company/our-approach",
    navbarTheme: "dark",
    heroVariant: "split-3d-circuit",
    accentHex: "#8BA2B7",
    eyebrow: "Company · Engineering Philosophy",
    title: "Engineering Over Hype. Systems Over Prompts.",
    subtitle:
      "We treat foundation models as one layer inside deterministic software—surrounded by typed contracts, evals, and full observability.",
    ctaLabel: "Work With Our Team",
    domainNoun: "systems-first engineering",
    stack: ["Typed Contracts", "Eval Harnesses", "Observability", "Clean Code"],
    pillars: [
      "Start with bottleneck mechanics and failure modes before model selection",
      "Isolate non-deterministic steps behind strict runtime validation",
      "Ship evaluation benchmarks alongside every production capability",
    ],
    metrics: [
      { value: "Test-Backed", label: "Workflow Specs" },
      { value: "Defensive", label: "Tool Boundaries" },
      { value: "Modular", label: "Model Independence" },
    ],
    sectionSequence: [
      "split-comparison",
      "metrics-banner",
      "alternating-showcase",
      "inline-form",
    ],
  },
  {
    href: "/company/how-we-work",
    navbarTheme: "dark",
    heroVariant: "blueprint-grid",
    accentHex: "#60A5FA",
    eyebrow: "Company · Delivery Process",
    title: "From Technical Discovery to Hardened Production.",
    subtitle:
      "A structured four-phase delivery cadence giving engineering and leadership teams total visibility at every milestone.",
    ctaLabel: "Book Discovery Call",
    domainNoun: "transparent delivery lifecycle",
    stack: ["Discovery", "Architecture Spec", "Iterative Sprints", "Handover"],
    pillars: [
      "Hands-on system discovery mapping APIs, schemas, and edge cases",
      "Weekly staging builds with live telemetry and evaluation scorecards",
      "Clean production rollout, operator runbooks, and team enablement",
    ],
    metrics: [
      { value: "Weekly", label: "Working Staging" },
      { value: "Documented", label: "Architecture Specs" },
      { value: "Clean", label: "Code Handover" },
    ],
    sectionSequence: [
      "timeline-roadmap",
      "interactive-pipeline",
      "accordion-specs",
      "motion-cta",
    ],
  },
  {
    href: "/company/partnerships",
    navbarTheme: "light",
    heroVariant: "editorial-asymmetric",
    accentHex: "#8299AE",
    eyebrow: "Company · Engineering Partnerships",
    title: "Partnering to Deliver Complex AI Software.",
    subtitle:
      "We collaborate with advisory teams, product studios, and B2B platforms needing dedicated senior AI systems engineering.",
    ctaLabel: "Discuss Partnership",
    domainNoun: "technical partnerships",
    stack: ["Joint Delivery", "Architecture Review", "Backend & RAG", "Enablement"],
    pillars: [
      "Co-delivery across agentic workflows, hybrid RAG, and integrations",
      "Clear technical scope and milestone accountability without friction",
      "Clean documentation empowering partner and client teams alike",
    ],
    metrics: [
      { value: "Aligned", label: "Technical Scope" },
      { value: "Senior", label: "Engineering Execution" },
      { value: "Flexible", label: "Engagement Model" },
    ],
    sectionSequence: [
      "taupe-cards",
      "walkthrough-stage",
      "inline-form",
    ],
  },
  {
    href: "/company/careers",
    navbarTheme: "light",
    heroVariant: "bento-grid-mosaic",
    accentHex: "#1E293B",
    heroImage: "/images/page-collab-2.jpg",
    eyebrow: "Company · Careers at Kavya AI Solution",
    title: "Engineer Systems That Run in Production.",
    subtitle:
      "We value builders who care deeply about clean TypeScript and Python systems, retrieval quality, API craft, and thoughtful UI.",
    ctaLabel: "Connect With Us",
    domainNoun: "engineering culture & craft",
    stack: ["TypeScript", "Python", "Next.js", "PostgreSQL", "Agent Systems"],
    pillars: [
      "AI Systems Engineers designing deterministic agent & RAG pipelines",
      "Full-Stack Product Engineers crafting crisp enterprise Next.js apps",
      "Integration Architects connecting real operational APIs reliably",
    ],
    metrics: [
      { value: "High", label: "Engineering Craft" },
      { value: "Real", label: "Production Systems" },
      { value: "Direct", label: "Builder Ownership" },
    ],
    sectionSequence: [
      "sticky-catalog",
      "statement-card",
      "inline-form",
    ],
  },
];

function findNavMeta(href: string) {
  for (const category of NAVIGATION_DATA) {
    for (const group of category.groups) {
      for (const item of group.items) {
        if (item.href === href) {
          return {
            categoryTitle: category.label,
            item,
            siblings: group.items.filter((s) => s.href !== href).slice(0, 3),
          };
        }
      }
    }
  }
  return null;
}

const ROUTE_HERO_VISUALS: Record<
  string,
  { image: string; enable3D?: boolean; threeDStyle?: ThreeDStyle }
> = {
  // Services
  "/services/custom-ai-agents": { image: "/images/page-hardware.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/services/multi-agent-systems": { image: "/images/page-hero-night.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/services/agentic-ai-solutions": { image: "/images/page-servers.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/ai-assistants": { image: "/images/page-glass-studio.jpg" },
  "/services/business-process-automation": { image: "/images/page-collab-1.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/workflow-automation": { image: "/images/page-servers.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/services/intelligent-process-automation": { image: "/images/page-telemetry.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/services/retrieval-augmented-generation": { image: "/images/page-telemetry.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/services/enterprise-knowledge-assistants": { image: "/images/page-collab-1.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/services/semantic-hybrid-search": { image: "/images/nav-services.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/services/document-intelligence": { image: "/images/page-laptop.jpg" },
  "/services/saas-platform-development": { image: "/images/page-glass-studio.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/custom-ai-applications": { image: "/images/page-collab-2.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/ai-powered-web-applications": { image: "/images/page-glass-studio.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/services/backend-api-development": { image: "/images/page-servers.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/customer-support-chatbots": { image: "/images/page-collab-2.jpg" },
  "/services/conversational-ai": { image: "/images/page-collab-1.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/internal-ai-assistants": { image: "/images/page-laptop.jpg" },
  "/services/llm-integration": { image: "/images/page-hardware.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/services/third-party-api-integration": { image: "/images/nav-solutions.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/services/database-ai-integration": { image: "/images/page-telemetry.jpg", enable3D: true, threeDStyle: "data-ribbon" },

  // Solutions
  "/solutions/business-process-automation": { image: "/images/page-laptop.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/solutions/sales-lead-automation": { image: "/images/page-glass-studio.jpg" },
  "/solutions/ai-customer-support": { image: "/images/page-collab-2.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/solutions/enterprise-knowledge-assistant": { image: "/images/page-hardware.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/solutions/document-processing-automation": { image: "/images/page-collab-1.jpg" },
  "/solutions/ai-powered-business-systems": { image: "/images/page-servers.jpg", enable3D: true, threeDStyle: "orbital-core" },

  // Industries
  "/industries/healthcare-pharmacy": { image: "/images/page-telemetry.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/industries/ecommerce-retail": { image: "/images/nav-industries.jpg" },
  "/industries/technology-saas": { image: "/images/page-hardware.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/industries/professional-services": { image: "/images/page-glass-studio.jpg" },
  "/industries/education": { image: "/images/page-collab-1.jpg", enable3D: true, threeDStyle: "orbital-core" },

  // Resources
  "/resources/blog-insights": { image: "/images/page-laptop.jpg" },
  "/resources/ai-guides": { image: "/images/nav-services.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/resources/case-studies": { image: "/images/page-collab-2.jpg" },
  "/resources/technical-articles": { image: "/images/page-servers.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/resources/documentation": { image: "/images/page-telemetry.jpg" },
  "/resources/faqs": { image: "/images/page-glass-studio.jpg" },

  // Company
  "/company/about-us": { image: "/images/page-hero-night.jpg", enable3D: true, threeDStyle: "orbital-core" },
  "/company/our-approach": { image: "/images/page-hardware.jpg", enable3D: true, threeDStyle: "neural-network" },
  "/company/how-we-work": { image: "/images/page-servers.jpg", enable3D: true, threeDStyle: "data-ribbon" },
  "/company/partnerships": { image: "/images/page-collab-1.jpg" },
  "/company/careers": { image: "/images/page-collab-2.jpg", enable3D: true, threeDStyle: "neural-network" },
};

function buildHero(recipe: RouteRecipe): HeroConfig {
  const visual = ROUTE_HERO_VISUALS[recipe.href] || {
    image: recipe.heroImage || "/images/page-hero-night.jpg",
    enable3D: true,
    threeDStyle: "orbital-core" as ThreeDStyle,
  };

  return {
    variant: recipe.heroVariant,
    eyebrow: recipe.eyebrow,
    title: recipe.title,
    subtitle: recipe.subtitle,
    ctaLabel: recipe.ctaLabel,
    ctaHref: "/demo",
    secondaryLabel: "How We Work",
    secondaryHref: "/company/how-we-work",
    accentHex: recipe.accentHex,
    image: visual.image,
    enable3D: visual.enable3D,
    threeDStyle: visual.threeDStyle,
    pillars: [
      {
        title: "Production Hardened",
        description: recipe.pillars[0],
      },
      {
        title: "Operational Fit",
        description: recipe.pillars[1],
      },
      {
        title: "Clean Stack Ownership",
        description: recipe.pillars[2],
      },
    ],
    stackBadges: recipe.stack,
    terminalTabs: [
      {
        label: "runtime.ts",
        command: `kavya inspect --target ${recipe.href.split("/").pop()}`,
        lines: [
          `[init] wired stack: ${recipe.stack.slice(0, 3).join(" + ")}`,
          `[check] ${recipe.pillars[0]}`,
          `[guard] ${recipe.pillars[1]}`,
          `[audit] telemetry active · zero unverified mutations`,
        ],
        status: "VERIFIED · READY",
      },
      {
        label: "contract.json",
        command: "kavya schema --validate-strict",
        lines: [
          "{",
          `  "domain": "${recipe.domainNoun}",`,
          `  "metrics": "${recipe.metrics.map((m) => `${m.value} ${m.label}`).join(" | ")}",`,
          `  "ownership": "100% client repository & cloud"`,
          "}",
        ],
        status: "TYPED SCHEMA PASS",
      },
    ],
    dossierStats: recipe.metrics.map((m, idx) => ({
      label: m.label,
      value: m.value,
      note: recipe.pillars[idx] || recipe.subtitle,
    })),
    chatPrompts: [
      {
        user: `Walk through ${recipe.domainNoun} across our live tools and policy constraints.`,
        steps: [
          "Verify user RBAC scope",
          `Execute ${recipe.stack[0]} lookup`,
          "Validate structured output",
        ],
        reply: `${recipe.pillars[0]}. ${recipe.pillars[2]}.`,
      },
      {
        user: "Show how ambiguous requests escalate to a human reviewer safely.",
        steps: [
          "Confidence threshold check",
          "Bundle trace + citations",
          "Queue operator approval card",
        ],
        reply: `${recipe.pillars[1]} — every escalation preserves full state and audit history.`,
      },
    ],
  };
}

function buildSection(
  kind: SectionKind,
  recipe: RouteRecipe
): PageSectionBlock {
  const navMeta = findNavMeta(recipe.href);
  const label = navMeta?.item.label || recipe.title;
  const siblings = navMeta?.siblings || [];

  switch (kind) {
    case "interactive-pipeline":
      return {
        kind: "interactive-pipeline",
        eyebrow: `${label.toUpperCase()} PIPELINE`,
        heading: `${label} Execution Topology`,
        subtitle: `Inspect each node in our ${recipe.domainNoun} pipeline—from validated intake through guarded system writes.`,
        accentHex: recipe.accentHex,
        steps: [
          {
            id: "ingest",
            title: "Validated Intake",
            role: "Ingress Gate",
            summary: recipe.pillars[0],
            guardrail: "Strict schema validation rejects malformed requests upfront.",
            samplePayload: `{\n  "pipeline": "${recipe.href.split("/").pop()}",\n  "auth_scope": "verified_rbac",\n  "schema_status": "valid"\n}`,
          },
          {
            id: "context",
            title: "Context Assembly",
            role: "Retrieval Layer",
            summary: `Assembles live permissions-checked data across ${recipe.stack.slice(0, 2).join(" and ")}.`,
            guardrail: "Row-level tenant boundaries enforced before model invocation.",
            samplePayload: `{\n  "sources_queried": ["postgres_core", "vector_index"],\n  "records_grounded": 4,\n  "acl_filtered": true\n}`,
          },
          {
            id: "reason",
            title: "Bounded AI Execution",
            role: "Decision Core",
            summary: recipe.pillars[1],
            guardrail: "Confidence scoring routes low-certainty cases to human review.",
            samplePayload: `{\n  "structured_action": "prepare_update",\n  "confidence": 0.96,\n  "escalation_needed": false\n}`,
          },
          {
            id: "commit",
            title: "Audited Write & Trace",
            role: "Commit Gate",
            summary: recipe.pillars[2],
            guardrail: "Idempotency keys prevent duplicate side effects on retry.",
            samplePayload: `{\n  "write_status": "committed",\n  "trace_id": "kv_98a41f",\n  "audit_logged": true\n}`,
          },
        ],
      };

    case "interactive-rag-sandbox":
      return {
        kind: "interactive-rag-sandbox",
        eyebrow: "RETRIEVAL & GROUNDING SANDBOX",
        heading: `Grounded Accuracy for ${label}`,
        subtitle:
          "Test how hybrid vector + keyword retrieval surfaces permission-checked snippets before synthesizing a cited answer.",
        queries: [
          {
            question: `How does ${label} prevent unverified claims or stale records?`,
            latency: "112ms · Hybrid RRF",
            chunks: [
              {
                source: "architecture/grounding-spec.md · §2.1",
                score: "Score 0.96",
                snippet: recipe.pillars[0],
              },
              {
                source: "policies/acl-boundaries.md · §4.3",
                score: "Score 0.93",
                snippet: recipe.pillars[2],
              },
            ],
            answer: `${recipe.pillars[0]}. In parallel, ${recipe.pillars[2]} — keeping every output verifiable back to indexed records.`,
          },
          {
            question: `What happens when ${recipe.domainNoun} encounters missing data?`,
            latency: "94ms · Policy Gate",
            chunks: [
              {
                source: "runtime/escalation-rules.md · §1.4",
                score: "Score 0.95",
                snippet: recipe.pillars[1],
              },
            ],
            answer: `Instead of guessing missing facts, the system halts downstream mutation and invokes the configured clarification or human review flow: ${recipe.pillars[1]}.`,
          },
        ],
      };

    case "interactive-chat-preview":
      return {
        kind: "interactive-chat-preview",
        heading: `Live ${label} Interaction Preview`,
        subtitle: `Explore how conversational turns execute verified lookups and enforce strict policy rules.`,
        scenarios: [
          {
            name: "Verified Lookup Flow",
            channel: "Web & Messaging",
            userMessage: `Need an immediate status breakdown and next action for ${recipe.domainNoun}.`,
            toolTrace: `verify_scope(user) -> ok | query_system(${recipe.stack[0]}) -> 3 matched records | policy_check -> pass`,
            botResponse: `Verified across live system records: ${recipe.pillars[0]}. Your workflow status is synchronized and ready for review.`,
            escalationRule: "Auto-escalate on mismatch",
          },
          {
            name: "Bounded Escalation Flow",
            channel: "Internal Copilot",
            userMessage: "Approve exception override above standard threshold.",
            toolTrace: "check_authority_limit() -> requires_human_signoff | bundle_context() -> attached",
            botResponse: `Exception exceeds automated policy limits. Prepared a full context brief with trace ID and routed cleanly to the on-call owner.`,
            escalationRule: "Strict role gate enforced",
          },
        ],
      };

    case "bento-capabilities":
      return {
        kind: "bento-capabilities",
        dark: recipe.navbarTheme === "light",
        accentHex: recipe.accentHex,
        eyebrow: `${label.toUpperCase()} CAPABILITIES`,
        heading: `Core Engineering Building Blocks`,
        items: [
          {
            tag: "FOUNDATION",
            title: "Deterministic Execution Core",
            description: recipe.pillars[0],
          },
          {
            tag: "DATA LAYER",
            title: recipe.stack[0] || "Typed APIs",
            description: `Native integration built cleanly over ${recipe.stack.slice(0, 2).join(" & ")}.`,
          },
          {
            tag: "SECURITY",
            title: "Scoped Permissions",
            description: "Role-based access controls and zero-retention boundaries on every call.",
          },
          {
            tag: "WORKFLOW FIT",
            title: "Targeted Bottleneck Resolution",
            description: recipe.pillars[1],
          },
          {
            tag: "OBSERVABILITY",
            title: "Traceable Logs",
            description: "Inspect latency, token spend, and step payloads in real time.",
          },
          {
            tag: "OWNERSHIP",
            title: "Full Repo Control",
            description: recipe.pillars[2],
          },
        ],
      };

    case "split-comparison":
      return {
        kind: "split-comparison",
        heading: `Generic Wrappers vs. Engineered ${label}`,
        subtitle: `See how Kavya AI Solution structures ${recipe.domainNoun} for dependable daily production.`,
        tabs: [
          {
            label: "Reliability & Guardrails",
            legacyTitle: "Ad-Hoc Prompt Chains",
            legacyPoints: [
              "Unvalidated free-text LLM outputs break downstream JSON parsers",
              "Silent retries overwrite duplicate records across CRMs and ERPs",
              "No structured visibility into why a workflow branched incorrectly",
            ],
            kavyaTitle: `${label} Systems`,
            kavyaPoints: [
              recipe.pillars[0],
              "Idempotent queue workers with dead-letter recovery on upstream errors",
              "Full request traces, citation links, and confidence review gates",
            ],
          },
          {
            label: "Ownership & Stack",
            legacyTitle: "Closed No-Code Glue",
            legacyPoints: [
              "Opaque SaaS subscription pricing scaling unpredictably per step",
              "Difficult version control, code review, or automated CI testing",
              "Tight vendor lock-in blocking custom security requirements",
            ],
            kavyaTitle: "Clean Owned Software",
            kavyaPoints: [
              recipe.pillars[2],
              `Standard ${recipe.stack.slice(0, 3).join(", ")} architecture maintained in Git`,
              "Model-agnostic gateways ready for commercial or open-weight LLMs",
            ],
          },
        ],
      };

    case "accordion-specs":
      return {
        kind: "accordion-specs",
        heading: `${label} Technical Specifications`,
        subtitle: `Key engineering guarantees, integration patterns, and deployment standards for ${recipe.domainNoun}.`,
        items: [
          {
            title: "Schema Validation & Error Recovery",
            summary: `${recipe.pillars[0]} When upstream APIs throttle or return partial responses, durable retry queues and fallback routing preserve state without duplicating side effects.`,
            tags: ["Typed JSON", "Idempotency", "Dead-Letter Queues"],
          },
          {
            title: "Security, Access Control & Data Boundaries",
            summary:
              "Every retrieval index and tool invocation honors authenticated user permissions. Systems deploy cleanly inside your private cloud or managed environment with scoped secrets.",
            tags: ["RBAC", "Private Cloud", "Zero Training Retention"],
          },
          {
            title: "Evaluation Suites & Production Observability",
            summary: `${recipe.pillars[1]} Continuous telemetry logs latency, accuracy checks, and escalation frequency so your engineering team maintains full confidence over time.`,
            tags: recipe.stack.slice(0, 3),
          },
          {
            title: "Repository Handover & Codebase Ownership",
            summary: `${recipe.pillars[2]} Delivered with clean TypeScript/Python modules, automated tests, environment manifests, and operator documentation.`,
            tags: ["100% Client IP", "CI/CD Ready", "Runbooks"],
          },
        ],
      };

    case "timeline-roadmap":
      return {
        kind: "timeline-roadmap",
        heading: `How We Ship ${label}`,
        subtitle: "Four focused delivery stages from discovery scope to production hardening.",
        phases: [
          {
            phase: "PHASE 01",
            title: "Workflow Discovery",
            details: "Map trigger events, API schemas, data sensitivity, and edge cases.",
            deliverable: "Architecture Spec",
          },
          {
            phase: "PHASE 02",
            title: "Core Pipeline Build",
            details: `Implement ${recipe.stack.slice(0, 2).join(" & ")} backbone with strict tool contracts.`,
            deliverable: "Staging Prototype",
          },
          {
            phase: "PHASE 03",
            title: "Eval & Guardrails",
            details: "Run regression benchmarks, exception routing, and latency tuning.",
            deliverable: "Eval Scorecard",
          },
          {
            phase: "PHASE 04",
            title: "Production Handover",
            details: "Deploy cleanly into your stack with dashboards and team runbooks.",
            deliverable: "Live Production Repo",
          },
        ],
      };

    case "taupe-cards":
      return {
        kind: "taupe-cards",
        heading: `${label}: Built for reliable production execution`,
        bgHex: "#A38F7A",
        cards: [
          { title: "Grounded in real workflows", description: recipe.pillars[0] },
          { title: "Guarded against edge failures", description: recipe.pillars[1] },
          { title: "Maintained like core software", description: recipe.pillars[2] },
        ],
      };

    case "sticky-catalog":
      return {
        kind: "sticky-catalog",
        cardBgHex: "#8BA2B7",
        groups: [
          {
            id: "core-capabilities",
            anchorLabel: "Core Modules",
            title: `${label} Components`,
            description: `Modular capabilities for ${recipe.domainNoun} built to plug directly into your software environment.`,
            ctaLabel: "Scope Modules",
            cards: [
              {
                eyebrow: "PRIMARY ARCHITECTURE",
                title: `${label} Execution Core`,
                description: recipe.pillars[0],
                linkLabel: "Request Architecture Spec",
                href: "/demo",
              },
              {
                eyebrow: "WORKFLOW GUARDRAILS",
                title: "Escalation & Policy Routing",
                description: recipe.pillars[1],
                linkLabel: "See Our Approach",
                href: "/company/our-approach",
              },
              {
                eyebrow: "STACK OWNERSHIP",
                title: recipe.stack.slice(0, 3).join(" · "),
                description: recipe.pillars[2],
                linkLabel: "Check How We Work",
                href: "/company/how-we-work",
              },
            ],
          },
          {
            id: "integration-specs",
            anchorLabel: "Integration & Security",
            title: "API Bridges & Governance",
            description:
              "Connect securely into existing CRMs, relational databases, and identity providers with zero fragile scripts.",
            ctaLabel: "Plan Integration",
            cards: [
              {
                eyebrow: "CONNECTORS",
                title: "Typed Third-Party API Wrappers",
                description:
                  "OAuth vaults, HMAC verification, and schema checks protect legacy endpoints from malformed inputs.",
                linkLabel: "Explore API Bridges",
                href: "/services/third-party-api-integration",
              },
              {
                eyebrow: "PRIVATE HOSTING",
                title: "Zero Vendor Lock-In",
                description:
                  "Deploy cleanly into your own cloud account with full repository ownership.",
                linkLabel: "Read FAQs",
                href: "/resources/faqs",
              },
            ],
          },
        ],
      };

    case "alternating-showcase":
      return {
        kind: "alternating-showcase",
        heading: `Inside the ${label} Architecture`,
        rows: [
          {
            monoTag: "LIVE SYSTEM EXECUTION",
            title: "Connected to Real Operational State",
            summary: `We wire ${label} directly into your real databases and operational APIs—combining structured SQL accuracy with generative reasoning.`,
            bullets: [recipe.pillars[0], recipe.pillars[1]],
            image: "/images/page-collab-1.jpg",
          },
          {
            monoTag: "PRODUCTION GOVERNANCE",
            title: "Audit Trails & Human Control",
            summary: `Every autonomous decision or document extraction carries clear lineage, latency telemetry, and human approval checkpoints.`,
            bullets: [
              recipe.pillars[2],
              `Built cleanly over ${recipe.stack.join(", ")}`,
            ],
            image: "/images/page-laptop.jpg",
          },
        ],
      };

    case "architecture-loop":
      return {
        kind: "architecture-loop",
        heading: "Reliability Is Engineered Into Every Layer",
        subtitle: `Precision in ${recipe.domainNoun} comes from uniting deterministic APIs, grounded AI reasoning, and human verification.`,
        steps: [
          {
            title: "Deterministic API & Schema Gate",
            description: recipe.pillars[0],
          },
          {
            title: "Grounded AI Reasoning",
            description: recipe.pillars[1],
          },
          {
            title: "Human-in-the-Loop Governance",
            description: recipe.pillars[2],
          },
        ],
      };

    case "metrics-banner":
      return {
        kind: "metrics-banner",
        heading: `Engineering standards across ${label}`,
        metrics: recipe.metrics,
      };

    case "statement-card":
      return {
        kind: "statement-card",
        bgHex: "#8299AE",
        statement:
          "We build AI software the way critical infrastructure should be built: deterministic boundaries around every model call, full trace visibility in production, and zero opaque vendor lock-in.",
        author: "Kavya AI Solution",
        role: "SYSTEMS ARCHITECTURE STANDARD",
      };

    case "walkthrough-stage":
      return {
        kind: "walkthrough-stage",
        heading: `${label} Execution Walkthrough`,
        items: [
          {
            tag: "intake-and-triage",
            title: "Stage 1 · Structured Intake & ACL Check",
            stages: [
              { label: "Input Normalized", detail: "Typed schema validated at ingress." },
              { label: "Scope Verified", detail: "User permissions & tenant boundaries checked." },
              { label: "Context Assembled", detail: "Live records + cited documents fetched." },
            ],
            traceOutput: "status: context_verified · latency: 118ms · acl_scope: matched",
          },
          {
            tag: "policy-verified-action",
            title: "Stage 2 · Grounded Reasoning & Validation",
            stages: [
              { label: "Structured Output", detail: "JSON payload generated with confidence score." },
              { label: "Invariant Check", detail: "Deterministic rules verified before mutation." },
              { label: "Action Routed", detail: "Committed cleanly via API or queued for approval." },
            ],
            traceOutput: "status: validated_ok · schema_check: passed · fallback: none",
          },
          {
            tag: "observability-and-evals",
            title: "Stage 3 · Live Telemetry & Regression Evals",
            stages: [
              { label: "Trace Archived", detail: "Prompt, citations, and tool args logged." },
              { label: "SLA Tracked", detail: "Latency & token metrics recorded per run." },
              { label: "Eval Promoted", detail: "Edge cases captured in benchmark suite." },
            ],
            traceOutput: "status: audited · retention: tenant_isolated · eval_pass: 100%",
          },
        ],
      };

    case "inline-form":
      return {
        kind: "inline-form",
        bgHex: "#212A42",
        heading: `Planning ${label}?`,
        description: `Tell us about the workflows, integrations, and reliability goals behind your ${recipe.domainNoun} roadmap.`,
        contextTitle: label,
      };

    case "related-cards": {
      const cards =
        siblings.length >= 3
          ? siblings.map((s) => ({
              badge: "CAPABILITY",
              systemPair: s.label,
              category: navMeta?.categoryTitle || "Kavya AI",
              title: s.description || `Explore ${s.label} engineering scope`,
              href: s.href,
            }))
          : [
              {
                badge: "CAPABILITY",
                systemPair: "Custom AI Agents",
                category: "Services",
                title: "Tool-Calling Autonomous Agents With Strict Guardrails",
                href: "/services/custom-ai-agents",
              },
              {
                badge: "RETRIEVAL",
                systemPair: "Production RAG",
                category: "Services",
                title: "Citation-Grounded Hybrid Search Over Internal Records",
                href: "/services/retrieval-augmented-generation",
              },
              {
                badge: "PROCESS",
                systemPair: "How We Work",
                category: "Company",
                title: "From Technical Discovery to Production Hardening",
                href: "/company/how-we-work",
              },
            ];
      return {
        kind: "related-cards",
        heading: "Explore Related Capabilities",
        cards,
      };
    }

    case "motion-cta":
      return {
        kind: "motion-cta",
        headline: `Deploy ${label} with Kavya AI Solution`,
        ctaLabel: "Book A Demo",
        ctaHref: "/demo",
      };
  }
}

export function getSubpageContent(href: string): ModularPageConfig | null {
  const recipe = ROUTE_RECIPES.find((r) => r.href === href);
  if (!recipe) return null;

  return {
    href: recipe.href,
    navbarTheme: recipe.navbarTheme,
    hero: buildHero(recipe),
    sections: recipe.sectionSequence.map((kind) => buildSection(kind, recipe)),
  };
}
