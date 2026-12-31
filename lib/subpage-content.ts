import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";

export type PageTemplateKind = "template-a" | "template-b" | "template-c";

export interface TemplateACard {
  eyebrow: string;
  title: string;
  description: string;
  linkLabel?: string;
  href?: string;
}

export interface TemplateAGroup {
  id: string;
  anchorLabel: string;
  title: string;
  description: string;
  ctaLabel?: string;
  cards: TemplateACard[];
}

export interface TemplateAContent {
  template: "template-a";
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroPillars: { title: string; description: string }[];
  catalogGroups: TemplateAGroup[];
  formHeading: string;
  formDescription: string;
}

export interface TemplateBFeatureRow {
  title: string;
  summary: string;
  bulletGroups: { heading: string; items: string[] }[];
}

export interface TemplateBEnvironmentRow {
  monoTag: string;
  title: string;
  summary: string;
  specs: string[];
  stackNote: string;
}

export interface TemplateBContent {
  template: "template-b";
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage?: string;
  taupeHeading: string;
  taupeCards: { title: string; description: string }[];
  featureSectionHeading: string;
  featureRows: TemplateBFeatureRow[];
  metricsHeading: string;
  metrics: { value: string; label: string }[];
  environmentsHeading: string;
  environmentRows: TemplateBEnvironmentRow[];
  bottomCtaTitle: string;
  bottomCtaLabel: string;
}

export interface TemplateCContent {
  template: "template-c";
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage?: string;
  stackBadges: string[];
  overviewHeading: string;
  overviewSubtitle: string;
  overviewItems: { title: string; description: string }[];
  architectureHeading: string;
  architectureSubtitle: string;
  architectureSteps: { title: string; description: string }[];
  principleStatement: string;
  principleAuthor: string;
  principleRole: string;
  walkthroughHeading: string;
  walkthroughs: {
    tag: string;
    title: string;
    stages: { label: string; detail: string }[];
    traceOutput: string;
  }[];
  relatedCards: {
    badge: string;
    systemPair: string;
    category: string;
    title: string;
    href: string;
  }[];
  bottomCtaTitle: string;
  bottomCtaLabel: string;
}

export type SubpageConfig =
  | TemplateAContent
  | TemplateBContent
  | TemplateCContent;

interface RouteOverride {
  template: PageTemplateKind;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  domainNoun: string;
  workflowFocus: string;
  capabilities: [string, string, string];
  stack: string[];
  metrics: [{ value: string; label: string }, { value: string; label: string }, { value: string; label: string }];
}

const ROUTE_OVERRIDES: Record<string, RouteOverride> = {
  // ── SERVICES: AI AGENTS & SYSTEMS ──────────────────────────────────────
  "/services/custom-ai-agents": {
    template: "template-b",
    eyebrow: "Services · AI Agents & Systems",
    heroTitle: "Custom AI Agents. Built for Real Workflows.",
    heroSubtitle:
      "Production-grade autonomous agents engineered to plan, invoke typed APIs, verify outputs, and resolve multi-step operational work.",
    primaryCta: "Scope Custom Agent",
    domainNoun: "agentic workflow orchestration",
    workflowFocus: "deterministic tool-calling, state recovery, and human escalation",
    capabilities: [
      "Goal-driven planning loops with strict JSON schema tool contracts",
      "Isolated execution sandboxes for SQL, CRM, ERP, and webhook actions",
      "Full trace observability with token cost, latency, and approval gates",
    ],
    stack: ["TypeScript", "Python", "Tool Calling", "Postgres", "OpenTelemetry"],
    metrics: [
      { value: "100%", label: "Schema-Validated Tool Calls" },
      { value: "<200ms", label: "Orchestration Routing Overhead" },
      { value: "24/7", label: "Audited Autonomous Execution" },
    ],
  },
  "/services/multi-agent-systems": {
    template: "template-b",
    eyebrow: "Services · AI Agents & Systems",
    heroTitle: "Multi-Agent Systems for Complex Operations.",
    heroSubtitle:
      "Coordinated specialist agents collaborating across research, verification, data mutation, and quality gates with shared memory.",
    primaryCta: "Design Multi-Agent System",
    domainNoun: "multi-agent coordination",
    workflowFocus: "supervisor routing, bounded handoffs, and state persistence",
    capabilities: [
      "Supervisor and specialist agent topologies with explicit delegation contracts",
      "Shared stateful scratchpads and conflict detection across concurrent tasks",
      "Automated evaluator agents that verify formatting and policy compliance",
    ],
    stack: ["Graph State Machines", "Redis / Postgres", "MCP Tools", "Next.js"],
    metrics: [
      { value: "Multi-Step", label: "Bounded Agent Handoffs" },
      { value: "Zero", label: "Silent Failure Swallowing" },
      { value: "Full", label: "Replayable Step Traces" },
    ],
  },
  "/services/agentic-ai-solutions": {
    template: "template-a",
    eyebrow: "Services · AI Agents & Systems",
    heroTitle: "Agentic AI Systems. Ready for Enterprise.",
    heroSubtitle:
      "Modular agent architectures designed for real business bottlenecks—engineered with permissions, guardrails, and clean API integration.",
    primaryCta: "Explore Agentic Modules",
    domainNoun: "agentic capability suites",
    workflowFocus: "end-to-end process ownership across internal tools",
    capabilities: [
      "Event-driven intake triage and contextual decision routing",
      "Cross-system reconciliation across billing, support, and operations tools",
      "Human-in-the-loop review queues for high-impact mutations",
    ],
    stack: ["REST & GraphQL", "Webhook Workers", "Structured Outputs", "RBAC"],
    metrics: [
      { value: "Typed", label: "Action Contracts" },
      { value: "Scoped", label: "Role Permissions" },
      { value: "Live", label: "Audit Telemetry" },
    ],
  },
  "/services/ai-assistants": {
    template: "template-c",
    eyebrow: "Services · AI Agents & Systems",
    heroTitle: "Enterprise AI Assistants Engine",
    heroSubtitle:
      "Role-aware operational assistants embedded directly inside your internal portals, CRM workflows, and engineering tooling.",
    primaryCta: "Book Architecture Demo",
    domainNoun: "enterprise assistant runtime",
    workflowFocus: "secure action execution grounded in company systems",
    capabilities: [
      "Unified conversational interface wired to live company databases",
      "Citation-backed answers with source deep-links and access enforcement",
      "One-click draft approvals and background task execution",
    ],
    stack: ["Next.js", "Streaming SSE", "pgvector", "OAuth / RBAC", "Webhooks"],
    metrics: [
      { value: "Role-Scoped", label: "Access Control" },
      { value: "Cited", label: "Source Verification" },
      { value: "Modular", label: "Provider Routing" },
    ],
  },

  // ── SERVICES: AI AUTOMATION ─────────────────────────────────────────────
  "/services/business-process-automation": {
    template: "template-c",
    eyebrow: "Services · AI Automation",
    heroTitle: "Business Process Automation Engine",
    heroSubtitle:
      "Replace brittle manual handoffs with resilient AI pipelines that classify inputs, extract structured records, and update downstream software.",
    primaryCta: "Book Process Audit",
    domainNoun: "end-to-end process automation",
    workflowFocus: "structured intake, validation rules, and ERP/CRM sync",
    capabilities: [
      "Automated email, form, and webhook ingestion with schema validation",
      "Exception queues for low-confidence edge cases instead of silent errors",
      "Idempotent synchronization into accounting, CRM, and fulfillment APIs",
    ],
    stack: ["Event Queues", "Python / Node", "Postgres", "Webhook Connectors"],
    metrics: [
      { value: "Idempotent", label: "Safe Retries" },
      { value: "Audited", label: "Every State Change" },
      { value: "24/7", label: "Continuous Processing" },
    ],
  },
  "/services/workflow-automation": {
    template: "template-a",
    eyebrow: "Services · AI Automation",
    heroTitle: "Intelligent Workflow Automation. Engineered cleanly.",
    heroSubtitle:
      "Durable event-driven workflows combining deterministic business logic with specialized LLM reasoning steps.",
    primaryCta: "Request Workflow Scope",
    domainNoun: "durable workflow automation",
    workflowFocus: "hybrid rules engines paired with LLM classification and extraction",
    capabilities: [
      "Trigger-to-action orchestration across Slack, email, sheets, and databases",
      "Deterministic validation gates between AI reasoning and external API calls",
      "Dead-letter recovery and operator alerting on upstream outages",
    ],
    stack: ["Queues", "REST Webhooks", "TypeScript", "Structured JSON"],
    metrics: [
      { value: "Hybrid", label: "Rules + AI Routing" },
      { value: "Observable", label: "Step-by-Step Logs" },
      { value: "Modular", label: "Zero Vendor Lock-in" },
    ],
  },
  "/services/intelligent-process-automation": {
    template: "template-b",
    eyebrow: "Services · AI Automation",
    heroTitle: "Intelligent Process Automation at Scale.",
    heroSubtitle:
      "Go beyond fixed RPA scripts with context-aware automation that handles unstructured documents, judgment calls, and exception recovery.",
    primaryCta: "Plan Automation Build",
    domainNoun: "intelligent operations pipelines",
    workflowFocus: "unstructured input understanding mapped to deterministic execution",
    capabilities: [
      "Unstructured PDF, email, and ticket normalization into clean relational rows",
      "Confidence thresholds with instant routing to human reviewers",
      "Closed-loop execution metrics for cycle time and error reduction",
    ],
    stack: ["Document Parsers", "LLM Extraction", "SQL Pipelines", "Audit Logs"],
    metrics: [
      { value: "Zero-RPA", label: "Fragility" },
      { value: "Confidence", label: "Gated Escalation" },
      { value: "API-First", label: "System Writes" },
    ],
  },

  // ── SERVICES: RAG & KNOWLEDGE SYSTEMS ───────────────────────────────────
  "/services/retrieval-augmented-generation": {
    template: "template-c",
    eyebrow: "Services · RAG & Knowledge Systems",
    heroTitle: "Production RAG & Knowledge Engine",
    heroSubtitle:
      "Accurate, citation-grounded retrieval systems over internal documentation, policies, catalogs, and technical repositories.",
    primaryCta: "Book RAG Review",
    domainNoun: "retrieval-augmented generation",
    workflowFocus: "hybrid vector + keyword search, reranking, and strict grounding",
    capabilities: [
      "Layout-aware document chunking preserving tables, headings, and clauses",
      "Hybrid BM25 + dense vector retrieval with cross-encoder reranking",
      "Inline citation verification so every answer links back to source passages",
    ],
    stack: ["pgvector", "Hybrid BM25", "Rerankers", "ACL Filtering", "Eval Harness"],
    metrics: [
      { value: "100%", label: "Passage Citations" },
      { value: "ACL-First", label: "Document Permissions" },
      { value: "Hybrid", label: "Lexical + Vector" },
    ],
  },
  "/services/enterprise-knowledge-assistants": {
    template: "template-b",
    eyebrow: "Services · RAG & Knowledge Systems",
    heroTitle: "Enterprise Knowledge Assistants.",
    heroSubtitle:
      "Turn scattered SOPs, engineering docs, contracts, and wikis into a fast, permission-aware institutional memory.",
    primaryCta: "Scope Knowledge Assistant",
    domainNoun: "institutional knowledge retrieval",
    workflowFocus: "cross-repository indexing with live incremental sync",
    capabilities: [
      "Automated connectors for Notion, Confluence, Google Drive, and Git repos",
      "Document-level permission mirroring respecting team roles",
      "Freshness tracking so superseded policies never leak into answers",
    ],
    stack: ["Incremental Sync", "Vector DB", "RBAC Filters", "Next.js UI"],
    metrics: [
      { value: "Real-Time", label: "Index Syncing" },
      { value: "Role-Safe", label: "Query Isolation" },
      { value: "Verified", label: "Source Snippets" },
    ],
  },
  "/services/semantic-hybrid-search": {
    template: "template-a",
    eyebrow: "Services · RAG & Knowledge Systems",
    heroTitle: "Semantic & Hybrid Search Architecture.",
    heroSubtitle:
      "Search pipelines engineered to understand domain intent, exact SKUs, technical terminology, and structured metadata filters.",
    primaryCta: "Design Search Pipeline",
    domainNoun: "hybrid search infrastructure",
    workflowFocus: "combining lexical precision with semantic recall and faceted filters",
    capabilities: [
      "Reciprocal rank fusion combining exact keyword matches with embeddings",
      "Metadata pre-filtering for tenant, date range, status, and category",
      "Query expansion and evaluation harnesses for precision/recall tuning",
    ],
    stack: ["pgvector / Qdrant", "FTS / BM25", "Cross-Encoder", "Faceted Filters"],
    metrics: [
      { value: "Sub-150ms", label: "Retrieval Target" },
      { value: "Hybrid", label: "Dense + Sparse" },
      { value: "Evaluated", label: "Recall Metrics" },
    ],
  },
  "/services/document-intelligence": {
    template: "template-c",
    eyebrow: "Services · RAG & Knowledge Systems",
    heroTitle: "Document Intelligence & Extraction",
    heroSubtitle:
      "Extract structured JSON records from complex invoices, compliance filings, clinical forms, and multi-page contracts with validation.",
    primaryCta: "Test Document Pipeline",
    domainNoun: "structured document parsing",
    workflowFocus: "OCR, table reconstruction, schema validation, and line-item checks",
    capabilities: [
      "Multi-column PDF, table, and scanned attachment extraction",
      "Cross-field math and business-rule checks before downstream sync",
      "Side-by-side bounding-box verification UI for rapid exception review",
    ],
    stack: ["Vision Models", "Layout OCR", "Zod / Pydantic", "Review Queue"],
    metrics: [
      { value: "Typed", label: "JSON Outputs" },
      { value: "Cross-Checked", label: "Validation Rules" },
      { value: "Auditable", label: "Field Lineage" },
    ],
  },

  // ── SERVICES: CUSTOM AI DEVELOPMENT & CHATBOTS & INTEGRATION ────────────
  "/services/custom-ai-applications": {
    template: "template-b",
    eyebrow: "Services · Custom AI Development",
    heroTitle: "Custom AI Software Engineered to Own.",
    heroSubtitle:
      "Full-stack AI applications tailored around your proprietary workflows, UI requirements, and infrastructure stack.",
    primaryCta: "Start Custom Build",
    domainNoun: "bespoke AI application engineering",
    workflowFocus: "production web apps, background workers, and evaluation tooling",
    capabilities: [
      "Clean Next.js / TypeScript frontends paired with resilient Python or Node backends",
      "Streaming UI states, optimistic actions, and human review consoles",
      "Full IP ownership, CI/CD pipelines, and comprehensive technical documentation",
    ],
    stack: ["Next.js", "TypeScript", "Python / FastAPI", "Postgres", "Vercel / Cloud"],
    metrics: [
      { value: "100%", label: "Code & IP Ownership" },
      { value: "Streaming", label: "Responsive UX" },
      { value: "Production", label: "CI/CD Hardened" },
    ],
  },
  "/services/ai-powered-web-applications": {
    template: "template-a",
    eyebrow: "Services · Custom AI Development",
    heroTitle: "AI-Powered Web Applications.",
    heroSubtitle:
      "Interactive SaaS products and internal web portals where generative interfaces, live telemetry, and structured workflows work as one.",
    primaryCta: "Scope Web Platform",
    domainNoun: "generative web interfaces",
    workflowFocus: "interactive canvases, copilot sidebars, and real-time API integration",
    capabilities: [
      "Generative UI components rendering structured cards, tables, and charts",
      "Low-latency streaming responses with resumable task state",
      "Multi-tenant authentication, billing hooks, and usage metering",
    ],
    stack: ["React / Next.js", "Tailwind CSS", "Streaming SSE", "Relational DB"],
    metrics: [
      { value: "Responsive", label: "App Router UX" },
      { value: "Multi-Tenant", label: "Clean Isolation" },
      { value: "Metered", label: "Token Telemetry" },
    ],
  },
  "/services/backend-api-development": {
    template: "template-c",
    eyebrow: "Services · Custom AI Development",
    heroTitle: "AI Backend & API Architecture",
    heroSubtitle:
      "High-throughput APIs, background job queues, model routers, and telemetry services engineered for demanding production traffic.",
    primaryCta: "Review Backend Specs",
    domainNoun: "AI service backend infrastructure",
    workflowFocus: "rate limiting, provider fallbacks, caching, and observability",
    capabilities: [
      "Multi-provider LLM gateways with automatic failover and cost tracking",
      "Durable job queues for long-running document and agent pipelines",
      "OpenAPI contracts, automated integration tests, and structured logging",
    ],
    stack: ["FastAPI / Node", "Redis Queues", "Postgres", "Docker", "OpenAPI"],
    metrics: [
      { value: "Multi-LLM", label: "Gateway Failover" },
      { value: "Async", label: "Durable Queues" },
      { value: "Strict", label: "API Contracts" },
    ],
  },
  "/services/customer-support-chatbots": {
    template: "template-b",
    eyebrow: "Services · AI Chatbots & Assistants",
    heroTitle: "Autonomous Support Systems That Resolve.",
    heroSubtitle:
      "Policy-grounded support assistants that authenticate users, inspect live order or account data, execute safe actions, and hand off seamlessly.",
    primaryCta: "Build Support System",
    domainNoun: "customer support resolution",
    workflowFocus: "live API lookups, policy boundaries, and warm agent handoff",
    capabilities: [
      "Direct integration with ticketing queues, order APIs, and help centers",
      "Strict hallucination guardrails preventing unauthorized commitments",
      "Full context summary passed automatically on human escalation",
    ],
    stack: ["Helpdesk APIs", "RAG Grounding", "Action Guards", "Web / Widget"],
    metrics: [
      { value: "Instant", label: "First Response" },
      { value: "Grounded", label: "Policy Checks" },
      { value: "Seamless", label: "Human Handoff" },
    ],
  },
  "/services/conversational-ai": {
    template: "template-a",
    eyebrow: "Services · AI Chatbots & Assistants",
    heroTitle: "Conversational AI Across Channels.",
    heroSubtitle:
      "Context-retaining dialogue systems deployed cleanly across web portals, messaging channels, and voice-adjacent operational flows.",
    primaryCta: "Explore Channels",
    domainNoun: "multi-channel conversational workflows",
    workflowFocus: "slot filling, clarification loops, and transactional execution",
    capabilities: [
      "Multi-turn state tracking across web chat, WhatsApp, and internal tools",
      "Clarifying question flows instead of guessing missing parameters",
      "Real-time webhook triggers for booking, quoting, and status updates",
    ],
    stack: ["State Machines", "Messaging APIs", "Typed Intents", "Memory Store"],
    metrics: [
      { value: "Stateful", label: "Multi-Turn Memory" },
      { value: "Omnichannel", label: "Unified Core" },
      { value: "Verified", label: "Slot Validation" },
    ],
  },
  "/services/internal-ai-assistants": {
    template: "template-c",
    eyebrow: "Services · AI Chatbots & Assistants",
    heroTitle: "Internal Copilots for Every Team",
    heroSubtitle:
      "Empower sales, operations, finance, and engineering teams with a single secure interface to query internal tools and trigger workflows.",
    primaryCta: "Demo Internal Copilot",
    domainNoun: "internal employee copilots",
    workflowFocus: "unified search and action execution across enterprise SaaS tools",
    capabilities: [
      "Read and write connectors respecting user OAuth scopes and permissions",
      "Department-specific skills for operations, legal review, and reporting",
      "Prompt governance and centralized cost/usage visibility",
    ],
    stack: ["Slack / Web", "SSO / RBAC", "SQL Read-Only", "MCP Integrations"],
    metrics: [
      { value: "Zero-Leak", label: "Permission Respect" },
      { value: "Governed", label: "Model Routing" },
      { value: "Actionable", label: "Tool Execution" },
    ],
  },
  "/services/llm-integration": {
    template: "template-a",
    eyebrow: "Services · AI Integration",
    heroTitle: "Seamless LLM Integration Into Production.",
    heroSubtitle:
      "Add reliable foundation model capabilities to existing software with unified SDK abstractions, caching, evaluation suites, and fallback routing.",
    primaryCta: "Integrate LLMs Cleanly",
    domainNoun: "model orchestration & routing",
    workflowFocus: "provider abstraction, prompt versioning, and regression evals",
    capabilities: [
      "Unified gateway across frontier commercial and open-weight models",
      "Versioned prompts paired with automated CI evaluation datasets",
      "Semantic caching and token-budget controls per tenant or feature",
    ],
    stack: ["AI Gateway", "OpenAI / Anthropic / Gemini", "Eval Harness", "Telemetry"],
    metrics: [
      { value: "Multi-Provider", label: "Zero Lock-In" },
      { value: "CI-Gated", label: "Prompt Evals" },
      { value: "Metered", label: "Cost Controls" },
    ],
  },
  "/services/third-party-api-integration": {
    template: "template-c",
    eyebrow: "Services · AI Integration",
    heroTitle: "Third-Party API & Tool Orchestration",
    heroSubtitle:
      "Connect AI agents safely to CRMs, ERPs, payment gateways, and legacy REST/SOAP APIs with retries, rate-limit handling, and schema wrappers.",
    primaryCta: "Map Your Integrations",
    domainNoun: "API middleware & connectors",
    workflowFocus: "safe tool wrappers, webhook reliability, and credential isolation",
    capabilities: [
      "Typed wrapper layer protecting legacy APIs from malformed AI parameters",
      "OAuth token refresh, signature verification, and exponential backoff",
      "Dry-run preview mode for testing integrations before production activation",
    ],
    stack: ["REST / GraphQL", "Webhooks", "OAuth2 Vault", "Circuit Breakers"],
    metrics: [
      { value: "Typed", label: "Safe Wrappers" },
      { value: "Resilient", label: "Rate-Limit Queues" },
      { value: "Audited", label: "Outbound Payloads" },
    ],
  },
  "/services/database-ai-integration": {
    template: "template-b",
    eyebrow: "Services · AI Integration",
    heroTitle: "Database & AI Pipeline Integration.",
    heroSubtitle:
      "Combine PostgreSQL, warehouses, and vector indexes so AI systems query live structured data and unstructured context accurately.",
    primaryCta: "Connect Data Layer",
    domainNoun: "hybrid database & AI connectivity",
    workflowFocus: "text-to-SQL with schema scoping, vector indexing, and row-level security",
    capabilities: [
      "Permission-scoped natural language to parameterized SQL execution",
      "Automated embedding pipelines synced via database change-data-capture",
      "Read-only replica routing and query timeout safeguards",
    ],
    stack: ["PostgreSQL", "pgvector", "Read Replicas", "CDC Sync", "SQL Guards"],
    metrics: [
      { value: "Parameterized", label: "Safe Queries" },
      { value: "Live Sync", label: "CDC Embeddings" },
      { value: "Row-Scoped", label: "Tenant Security" },
    ],
  },

  // ── SOLUTIONS (6) ───────────────────────────────────────────────────────
  "/solutions/business-process-automation": {
    template: "template-c",
    eyebrow: "Solutions · Operational Automation",
    heroTitle: "End-to-End Process Automation",
    heroSubtitle:
      "Automate repetitive cross-department operations from initial intake through verification, approvals, and system-of-record updates.",
    primaryCta: "Book Solution Demo",
    domainNoun: "operational workflow automation",
    workflowFocus: "connecting email, documents, approvals, and ERP databases",
    capabilities: [
      "Automated triage and classification of incoming operational requests",
      "Structured data extraction matched against vendor and client records",
      "Manager approval flows with full audit history",
    ],
    stack: ["Queues", "OCR + LLMs", "ERP APIs", "Slack / Email"],
    metrics: [
      { value: "End-to-End", label: "Trigger to Write" },
      { value: "Human-Gated", label: "High-Risk Steps" },
      { value: "Auditable", label: "Full Logs" },
    ],
  },
  "/solutions/sales-lead-automation": {
    template: "template-b",
    eyebrow: "Solutions · Revenue Systems",
    heroTitle: "Intelligent Sales & Lead Automation.",
    heroSubtitle:
      "Qualify inbound prospects immediately, enrich company context, draft personalized responses, and keep CRM records spotless.",
    primaryCta: "Automate Sales Ops",
    domainNoun: "revenue & lead orchestration",
    workflowFocus: "instant lead enrichment, qualification scoring, and CRM hygiene",
    capabilities: [
      "Real-time inbound lead scoring against ideal customer criteria",
      "Context-aware follow-up drafts grounded in your real service catalog",
      "Bi-directional HubSpot / Salesforce sync with zero duplicate entries",
    ],
    stack: ["CRM APIs", "Enrichment Pipes", "Lead Scoring", "Calendar Sync"],
    metrics: [
      { value: "< 60s", label: "Qualification Latency" },
      { value: "Clean", label: "CRM Syncing" },
      { value: "Contextual", label: "Draft Responses" },
    ],
  },
  "/solutions/ai-customer-support": {
    template: "template-c",
    eyebrow: "Solutions · Customer Operations",
    heroTitle: "AI Customer Support Systems",
    heroSubtitle:
      "Deliver instant, accurate resolutions connected to live order status, billing policies, and help documentation—with seamless human handoff.",
    primaryCta: "Explore Support Engine",
    domainNoun: "intelligent customer resolution",
    workflowFocus: "policy-verified answers plus safe account actions",
    capabilities: [
      "Instant lookup of account entitlements, orders, and subscription state",
      "Strict brand tone and escalation boundaries per ticket category",
      "Automated QA summarization on resolved customer conversations",
    ],
    stack: ["Ticketing APIs", "Policy RAG", "Action Guardrails", "Analytics"],
    metrics: [
      { value: "24/7", label: "Coverage" },
      { value: "Grounded", label: "Policy Adherence" },
      { value: "Zero-Drop", label: "Agent Escalation" },
    ],
  },
  "/solutions/enterprise-knowledge-assistant": {
    template: "template-a",
    eyebrow: "Solutions · Knowledge Systems",
    heroTitle: "Enterprise Knowledge Assistant.",
    heroSubtitle:
      "Give every team instant, cited answers across SOPs, engineering specs, contracts, and historical project records.",
    primaryCta: "Deploy Knowledge Base",
    domainNoun: "organization-wide knowledge retrieval",
    workflowFocus: "hybrid indexing with strict access control lists",
    capabilities: [
      "Unified search across wikis, PDFs, tickets, and spreadsheets",
      "Inline citations linking straight to the authoritative section",
      "Role-aware visibility so sensitive records stay compartmentalized",
    ],
    stack: ["Hybrid Search", "Document Parsers", "RBAC Mirroring", "Web UI"],
    metrics: [
      { value: "Cited", label: "Every Claim" },
      { value: "Scoped", label: "Team Permissions" },
      { value: "Fresh", label: "Incremental Sync" },
    ],
  },
  "/solutions/document-processing-automation": {
    template: "template-b",
    eyebrow: "Solutions · Document Pipelines",
    heroTitle: "Document Processing Automation.",
    heroSubtitle:
      "Turn invoices, onboarding packets, contracts, and scanned tables into validated structured records ready for your database.",
    primaryCta: "Streamline Documents",
    domainNoun: "automated document extraction",
    workflowFocus: "high-accuracy field extraction and line-item reconciliation",
    capabilities: [
      "Multi-layout PDF parsing across varying vendor templates",
      "Automated totals, tax, and duplicate checking before DB commit",
      "Exception review workbench highlighting low-confidence fields",
    ],
    stack: ["Multimodal OCR", "Schema Validation", "Review UI", "API Webhooks"],
    metrics: [
      { value: "Typed", label: "Clean JSON" },
      { value: "Reconciled", label: "Rule Checks" },
      { value: "Flagged", label: "Edge Exceptions" },
    ],
  },
  "/solutions/ai-powered-business-systems": {
    template: "template-a",
    eyebrow: "Solutions · Core Software",
    heroTitle: "AI-Powered Business Systems.",
    heroSubtitle:
      "Bespoke operational platforms combining relational databases, role-based portals, and embedded AI automation built around how your business runs.",
    primaryCta: "Architect Your System",
    domainNoun: "custom AI business platforms",
    workflowFocus: "replacing scattered spreadsheets with cohesive intelligent software",
    capabilities: [
      "Custom dashboards with embedded copilots and automated triage queues",
      "Unified audit trails linking human decisions and AI recommendations",
      "Modular architecture built for long-term engineering maintainability",
    ],
    stack: ["Next.js", "PostgreSQL", "AI Workers", "Role Access", "REST APIs"],
    metrics: [
      { value: "Custom", label: "Workflow Fit" },
      { value: "Unified", label: "Data + AI Layer" },
      { value: "Maintainable", label: "Clean Codebase" },
    ],
  },

  // ── INDUSTRIES (5) ──────────────────────────────────────────────────────
  "/industries/healthcare-pharmacy": {
    template: "template-c",
    eyebrow: "Industries · Healthcare & Pharmacy",
    heroTitle: "Healthcare & Pharmacy AI Systems",
    heroSubtitle:
      "Privacy-first document workflows, inventory intelligence, clinical scheduling assistants, and policy-grounded support systems.",
    primaryCta: "Discuss Healthcare Scope",
    domainNoun: "healthcare operational workflows",
    workflowFocus: "strict data isolation, intake parsing, and verification safeguards",
    capabilities: [
      "Structured extraction from referral packets, lab reports, and intake forms",
      "Pharmacy catalog & inventory query assistants grounded in approved formularies",
      "Zero external training retention guarantees and full audit logging",
    ],
    stack: ["Isolated VPC / DB", "Zero-Retention API", "OCR Extraction", "RBAC"],
    metrics: [
      { value: "Isolated", label: "Data Boundaries" },
      { value: "Audited", label: "Access Trails" },
      { value: "Verified", label: "Formularies & SOPs" },
    ],
  },
  "/industries/ecommerce-retail": {
    template: "template-b",
    eyebrow: "Industries · E-Commerce & Retail",
    heroTitle: "Commerce AI Systems Built to Convert.",
    heroSubtitle:
      "Semantic product discovery, live order-aware support agents, and catalog enrichment pipelines engineered for modern retail.",
    primaryCta: "Scale Retail AI",
    domainNoun: "commerce & catalog intelligence",
    workflowFocus: "natural-language search, post-purchase support, and catalog ops",
    capabilities: [
      "Hybrid catalog search understanding intent, attributes, and sizing",
      "Support agents wired to live order tracking, returns, and exchanges",
      "Automated SKU attribute normalization and multi-channel catalog sync",
    ],
    stack: ["Storefront APIs", "Vector Catalog", "Support Agents", "Sync Pipes"],
    metrics: [
      { value: "Real-Time", label: "Order Context" },
      { value: "Semantic", label: "SKU Discovery" },
      { value: "Automated", label: "Catalog Enrichment" },
    ],
  },
  "/industries/technology-saas": {
    template: "template-a",
    eyebrow: "Industries · Technology & SaaS",
    heroTitle: "AI Features & Copilots for SaaS Teams.",
    heroSubtitle:
      "Ship production agentic workflows, customer-facing copilots, and onboarding automation directly inside your SaaS platform.",
    primaryCta: "Ship SaaS AI Faster",
    domainNoun: "embedded SaaS AI capabilities",
    workflowFocus: "multi-tenant isolation, streaming UX, and usage metering",
    capabilities: [
      "Tenant-isolated vector indexes and strict permission checks per workspace",
      "In-app copilot interfaces wired cleanly to your existing backend actions",
      "Evaluation harnesses preventing regressions across model updates",
    ],
    stack: ["Next.js / React", "Multi-Tenant Vector", "Streaming", "CI Evals"],
    metrics: [
      { value: "Tenant-Safe", label: "Workspace Isolation" },
      { value: "Eval-Backed", label: "Model Updates" },
      { value: "Low-Latency", label: "Streaming UX" },
    ],
  },
  "/industries/professional-services": {
    template: "template-c",
    eyebrow: "Industries · Professional Services",
    heroTitle: "Knowledge & Delivery Systems for Firms",
    heroSubtitle:
      "Accelerate proposal drafting, contract review, engagement research, and institutional knowledge lookup with full citation traceability.",
    primaryCta: "Explore Firm Systems",
    domainNoun: "firm knowledge & document automation",
    workflowFocus: "citation-backed drafting and precedent retrieval across matter files",
    capabilities: [
      "Clause comparison and obligation extraction across client agreements",
      "Citation-grounded precedent search across anonymized prior engagements",
      "Automated timesheet, intake, and engagement kickoff workflows",
    ],
    stack: ["Document RAG", "Redline Diffs", "Matter Permissions", "Audit Logs"],
    metrics: [
      { value: "Traceable", label: "Clause Citations" },
      { value: "Scoped", label: "Matter Isolation" },
      { value: "Consistent", label: "Review Checklists" },
    ],
  },
  "/industries/education": {
    template: "template-b",
    eyebrow: "Industries · Education & EdTech",
    heroTitle: "Curriculum-Grounded Learning Systems.",
    heroSubtitle:
      "Build adaptive tutoring assistants, curriculum search platforms, and admissions workflow automation grounded strictly in approved material.",
    primaryCta: "Scope EdTech Build",
    domainNoun: "grounded educational AI systems",
    workflowFocus: "syllabus-locked retrieval, Socratic guidance, and administrative automation",
    capabilities: [
      "Assistants constrained strictly to verified textbooks and course syllabi",
      "Automated student admissions triage, document checks, and FAQ handling",
      "Guardrails promoting step-by-step understanding rather than shortcut answers",
    ],
    stack: ["Curriculum RAG", "Pedagogy Guards", "LMS APIs", "Usage Analytics"],
    metrics: [
      { value: "Syllabus-Only", label: "Grounding" },
      { value: "Safe-Mode", label: "Content Guardrails" },
      { value: "LMS-Ready", label: "API Sync" },
    ],
  },

  // ── RESOURCES (6) ───────────────────────────────────────────────────────
  "/resources/blog-insights": {
    template: "template-a",
    eyebrow: "Resources · Blog & Insights",
    heroTitle: "Engineering Insights on Production AI.",
    heroSubtitle:
      "Practical field notes from building multi-agent workflows, hybrid RAG architectures, and reliable AI business software.",
    primaryCta: "Request Briefing",
    domainNoun: "architecture notes and engineering lessons",
    workflowFocus: "lessons learned moving AI from fragile notebooks to production systems",
    capabilities: [
      "Why deterministic validation gates matter more than prompt tweaks",
      "Designing human escalation flows for autonomous business agents",
      "Cost and latency patterns across multi-model routing gateways",
    ],
    stack: ["Architecture", "Observability", "Evals", "Workflow Design"],
    metrics: [
      { value: "Practical", label: "Field Notes" },
      { value: "Zero-Hype", label: "Systems Focus" },
      { value: "Engineering", label: "Firsthand Patterns" },
    ],
  },
  "/resources/ai-guides": {
    template: "template-a",
    eyebrow: "Resources · AI Implementation Guides",
    heroTitle: "Technical Playbooks for AI Systems.",
    heroSubtitle:
      "Structured architecture guides covering agent planning loops, hybrid retrieval tuning, security boundaries, and API integration.",
    primaryCta: "Ask for Playbook Session",
    domainNoun: "implementation blueprints",
    workflowFocus: "decision frameworks for selecting the right AI pattern per workload",
    capabilities: [
      "Choosing between fixed DAG workflows and autonomous agent loops",
      "Chunking strategies for tables, technical docs, and policy manuals",
      "Building lightweight evaluation datasets before writing production prompts",
    ],
    stack: ["Playbooks", "RAG Tuning", "Agent Topologies", "Eval Setup"],
    metrics: [
      { value: "Clear", label: "Decision Trees" },
      { value: "Actionable", label: "Specs & Patterns" },
      { value: "Maintained", label: "Modern Stacks" },
    ],
  },
  "/resources/case-studies": {
    template: "template-b",
    eyebrow: "Resources · Solution Blueprints",
    heroTitle: "How Real Business Workflows Are Automated.",
    heroSubtitle:
      "Detailed architectural breakdowns showing how Kavya AI Solution engineers agents, RAG search, and workflow automation for core operations.",
    primaryCta: "Walk Through a Blueprint",
    domainNoun: "system blueprints",
    workflowFocus: "problem framing, system topology, and verification safeguards",
    capabilities: [
      "Intake triage + ERP sync automation blueprints",
      "Permission-aware knowledge assistant system diagrams",
      "Multi-step document validation and exception queue designs",
    ],
    stack: ["Blueprints", "Topology Diagrams", "Guardrail Design", "Metrics"],
    metrics: [
      { value: "End-to-End", label: "System Maps" },
      { value: "Transparent", label: "Trade-Offs" },
      { value: "Reproducible", label: "Clean Patterns" },
    ],
  },
  "/resources/technical-articles": {
    template: "template-a",
    eyebrow: "Resources · Technical Deep Dives",
    heroTitle: "Deep Dives Into Agentic Architecture.",
    heroSubtitle:
      "Code-level examinations of tool schema enforcement, hybrid vector search scoring, streaming UX, and database integration.",
    primaryCta: "Connect With Engineering",
    domainNoun: "technical architecture briefs",
    workflowFocus: "reliability, structured outputs, and error handling patterns",
    capabilities: [
      "Typed tool execution and idempotent mutation design",
      "Reciprocal rank fusion and cross-encoder latency budgets",
      "Tracing multi-turn agent memory without context window bloat",
    ],
    stack: ["TypeScript", "Python", "PostgreSQL", "OpenTelemetry"],
    metrics: [
      { value: "Code-First", label: "Discussions" },
      { value: "Rigorous", label: "Failure Analysis" },
      { value: "Direct", label: "Engineer Notes" },
    ],
  },
  "/resources/documentation": {
    template: "template-c",
    eyebrow: "Resources · Documentation",
    heroTitle: "Integration & Architecture Reference",
    heroSubtitle:
      "Technical overview of how we structure API contracts, webhook payloads, authentication boundaries, and deployment handoff docs.",
    primaryCta: "Request Technical Specs",
    domainNoun: "integration documentation standards",
    workflowFocus: "clear API schemas, runbooks, and environment configurations",
    capabilities: [
      "OpenAPI endpoint specifications and webhook retry guarantees",
      "Environment variable manifests and secrets management checklists",
      "Operator runbooks for monitoring, log inspection, and key rotation",
    ],
    stack: ["OpenAPI 3.1", "Webhook HMAC", "Runbooks", "CI/CD Guides"],
    metrics: [
      { value: "Documented", label: "Every Endpoint" },
      { value: "Handover", label: "Operator Runbooks" },
      { value: "Testable", label: "Local & Staging" },
    ],
  },
  "/resources/faqs": {
    template: "template-a",
    eyebrow: "Resources · Frequently Asked Questions",
    heroTitle: "Clear Answers on Scope, Ownership & Security.",
    heroSubtitle:
      "Straightforward answers about how Kavya AI Solution scopes engagements, deploys into your cloud, and transfers full codebase ownership.",
    primaryCta: "Ask a Specific Question",
    domainNoun: "engagement & technical FAQs",
    workflowFocus: "deployment models, model privacy, timelines, and code ownership",
    capabilities: [
      "You retain 100% ownership of source code, prompts, and vector indexes",
      "Deployable in your AWS, GCP, Azure, Vercel, or private cloud environment",
      "Model-agnostic architecture supporting commercial and open-weight LLMs",
    ],
    stack: ["Your Cloud", "Zero Lock-In", "Private Data", "Full Repo Access"],
    metrics: [
      { value: "100%", label: "Client Code IP" },
      { value: "Private", label: "Data Handling" },
      { value: "Transparent", label: "Milestone Delivery" },
    ],
  },

  // ── COMPANY (5) ─────────────────────────────────────────────────────────
  "/company/about-us": {
    template: "template-c",
    eyebrow: "Company · Kavya AI Solution",
    heroTitle: "Innovate. Automate. Grow.",
    heroSubtitle:
      "Kavya AI Solution is an AI Systems & Automation company engineering dependable agents, RAG platforms, and intelligent software for modern businesses.",
    primaryCta: "Start a Conversation",
    domainNoun: "AI systems engineering",
    workflowFocus: "production reliability, clean codebases, and measurable utility",
    capabilities: [
      "Full-stack AI engineering from system design to cloud deployment",
      "Focus on real operational leverage rather than disposable demos",
      "Deep integration expertise across web software, APIs, and databases",
    ],
    stack: ["AI Agents", "RAG Search", "Automation", "Custom Software"],
    metrics: [
      { value: "Production", label: "First Engineering" },
      { value: "Full-Stack", label: "API to Frontend" },
      { value: "Reliable", label: "Maintainable Code" },
    ],
  },
  "/company/our-approach": {
    template: "template-b",
    eyebrow: "Company · Engineering Philosophy",
    heroTitle: "Engineering Over Hype. Systems Over Prompts.",
    heroSubtitle:
      "We treat AI as one component inside a deterministic software architecture—pairing foundation models with strong schemas, tests, and observability.",
    primaryCta: "Work With Us",
    domainNoun: "systems-first AI methodology",
    workflowFocus: "testable harnesses, failure modes, and clean separation of concerns",
    capabilities: [
      "Start with the workflow bottleneck and failure modes before picking models",
      "Isolate probabilistic LLM calls behind strict validation layers",
      "Build evaluation suites alongside every core capability",
    ],
    stack: ["Deterministic Cores", "Eval Harnesses", "Observability", "Clean Code"],
    metrics: [
      { value: "Test-Backed", label: "Prompt Specs" },
      { value: "Defensive", label: "Tool Boundaries" },
      { value: "Modular", label: "Swappable Models" },
    ],
  },
  "/company/how-we-work": {
    template: "template-c",
    eyebrow: "Company · Delivery Process",
    heroTitle: "From Architecture Scope to Live System",
    heroSubtitle:
      "A clear, collaborative four-stage delivery cadence—discovery, architecture specification, iterative engineering, and production hardening.",
    primaryCta: "Book Discovery Call",
    domainNoun: "structured engineering delivery",
    workflowFocus: "milestone transparency, weekly working demos, and clean handoff",
    capabilities: [
      "Technical discovery mapping systems, data schemas, and security constraints",
      "Weekly staging builds with live telemetry and evaluation scorecards",
      "Smooth production rollout, team training, and clean repository handover",
    ],
    stack: ["Discovery", "Architecture Spec", "Iterative Sprints", "Production Handoff"],
    metrics: [
      { value: "Weekly", label: "Staging Reviews" },
      { value: "Documented", label: "System Specs" },
      { value: "Supported", label: "Launch & Beyond" },
    ],
  },
  "/company/partnerships": {
    template: "template-b",
    eyebrow: "Company · Partnerships",
    heroTitle: "Partnering to Deliver Real AI Systems.",
    heroSubtitle:
      "We collaborate with technology consultancies, product studios, and SaaS teams that need dedicated AI systems and automation engineering.",
    primaryCta: "Discuss Partnership",
    domainNoun: "engineering partnerships",
    workflowFocus: "embedded AI system delivery alongside your product or advisory team",
    capabilities: [
      "Co-delivery on complex RAG, agentic, and backend integration tracks",
      "Transparent technical architecture ownership without channel conflict",
      "Reliable engineering execution backed by clear communication",
    ],
    stack: ["Joint Delivery", "Architecture Review", "API Engineering", "Enablement"],
    metrics: [
      { value: "Aligned", label: "Shared Goals" },
      { value: "Senior", label: "Engineering Focus" },
      { value: "Flexible", label: "Engagement Scope" },
    ],
  },
  "/company/careers": {
    template: "template-a",
    eyebrow: "Company · Careers at Kavya AI Solution",
    heroTitle: "Build Systems That Actually Run in Production.",
    heroSubtitle:
      "We look for curious builders who care deeply about full-stack engineering, distributed systems, evaluation rigor, and thoughtful UX.",
    primaryCta: "Reach Out to Our Team",
    domainNoun: "engineering roles & culture",
    workflowFocus: "high ownership, clean code, and shipping working AI software",
    capabilities: [
      "AI Systems Engineers working across Python, TypeScript, and vector pipelines",
      "Full-Stack Product Engineers crafting crisp enterprise Next.js interfaces",
      "Automation & Integration Architects connecting real-world APIs cleanly",
    ],
    stack: ["TypeScript", "Python", "Next.js", "PostgreSQL", "AI Orchestration"],
    metrics: [
      { value: "High", label: "Code Craft" },
      { value: "Real", label: "Systems Built" },
      { value: "Direct", label: "Team Collaboration" },
    ],
  },
};

function findNavMeta(href: string) {
  for (const category of NAVIGATION_DATA) {
    for (const group of category.groups) {
      for (const item of group.items) {
        if (item.href === href) {
          return {
            categoryTitle: category.label,
            groupTitle: group.title || category.label,
            item,
            siblings: group.items.filter((s) => s.href !== href).slice(0, 3),
          };
        }
      }
    }
  }
  return null;
}

function buildTemplateA(override: RouteOverride, href: string): TemplateAContent {
  const navMeta = findNavMeta(href);
  const label = navMeta?.item.label || override.heroTitle;

  return {
    template: "template-a",
    eyebrow: override.eyebrow,
    heroTitle: override.heroTitle,
    heroSubtitle: override.heroSubtitle,
    heroCtaLabel: override.primaryCta,
    heroPillars: [
      {
        title: "Built for Production",
        description: `Every ${label} system is engineered with strict schema validation, clean error recovery, and zero disposable prototype shortcuts.`,
      },
      {
        title: "Targeted at Real Bottlenecks",
        description: `Focused on ${override.workflowFocus}, eliminating manual bottlenecks across your daily operations.`,
      },
      {
        title: "Clean Stack Ownership",
        description: `Deployed cleanly with ${override.stack.slice(0, 3).join(", ")} so your team retains control of models, prompts, and infrastructure.`,
      },
    ],
    catalogGroups: [
      {
        id: "core-capabilities",
        anchorLabel: "Core Capabilities",
        title: `${label} Modules`,
        description: `Modular building blocks for ${override.domainNoun} engineered to connect cleanly into your existing software environment.`,
        ctaLabel: "Scope Modules",
        cards: [
          {
            eyebrow: "PRIMARY ARCHITECTURE",
            title: `${label} Execution Core`,
            description: override.capabilities[0],
            linkLabel: "Request Architecture Spec",
            href: "/demo",
          },
          {
            eyebrow: "TOOL & API LAYER",
            title: "Deterministic Integration Bridge",
            description: override.capabilities[1],
            linkLabel: "Review Integrations",
            href: "/services/third-party-api-integration",
          },
          {
            eyebrow: "OBSERVABILITY & SAFETY",
            title: "Guardrails & Execution Telemetry",
            description: override.capabilities[2],
            linkLabel: "Explore Approach",
            href: "/company/our-approach",
          },
        ],
      },
      {
        id: "architecture-patterns",
        anchorLabel: "System Patterns",
        title: "Production Integration Patterns",
        description:
          "Proven engineering patterns covering ingestion, schema validation, human-in-the-loop review, and downstream writes.",
        ctaLabel: "Discuss Integration",
        cards: [
          {
            eyebrow: "DATA & RETRIEVAL",
            title: "Grounded Context Pipeline",
            description:
              "Connects structured SQL data and unstructured documents with permission-aware retrieval before generating responses or actions.",
            linkLabel: "See RAG Architecture",
            href: "/services/retrieval-augmented-generation",
          },
          {
            eyebrow: "HUMAN-IN-LOOP",
            title: "Approval & Exception Routing",
            description:
              "Confidence thresholds pause ambiguous actions and route crisp review cards to operators before executing state changes.",
            linkLabel: "Explore Workflow Design",
            href: "/services/workflow-automation",
          },
          {
            eyebrow: "EVALUATION",
            title: "Continuous Regression Harness",
            description:
              "Automated test suites evaluate accuracy, latency, and schema adherence whenever models or instructions evolve.",
            linkLabel: "See How We Work",
            href: "/company/how-we-work",
          },
        ],
      },
      {
        id: "technical-stack",
        anchorLabel: "Deployment & Stack",
        title: "Supported Stack & Environments",
        description:
          "Model-agnostic and cloud-flexible delivery tailored to your security posture and engineering preferences.",
        ctaLabel: "Review Stack",
        cards: [
          {
            eyebrow: "RUNTIME STACK",
            title: override.stack.join(" · "),
            description: `Engineered around battle-tested primitives (${override.stack.join(", ")}) for fast maintenance by internal engineering teams.`,
            linkLabel: "Talk With Engineers",
            href: "/demo",
          },
          {
            eyebrow: "HOSTING & PRIVACY",
            title: "Private Cloud & VPC Deployment",
            description:
              "Deploy into your managed cloud infrastructure with scoped secrets, private data boundaries, and zero third-party training exposure.",
            linkLabel: "Check FAQs",
            href: "/resources/faqs",
          },
        ],
      },
    ],
    formHeading: `Planning ${label}?`,
    formDescription: `Share the systems, workflows, or operational constraints behind your ${override.domainNoun} goals and we will map a clean engineering scope.`,
  };
}

function buildTemplateB(override: RouteOverride, href: string): TemplateBContent {
  const navMeta = findNavMeta(href);
  const label = navMeta?.item.label || override.heroTitle;

  return {
    template: "template-b",
    eyebrow: override.eyebrow,
    heroTitle: override.heroTitle,
    heroSubtitle: override.heroSubtitle,
    heroCtaLabel: override.primaryCta,
    heroImage: "/images/page-hero-night.jpg",
    taupeHeading: `${label}: Built for reliable production execution`,
    taupeCards: [
      {
        title: "Engineered from real workflows",
        description: override.capabilities[0],
      },
      {
        title: "Validated outputs, clear guardrails",
        description: override.capabilities[1],
      },
      {
        title: "Contained execution environments",
        description: override.capabilities[2],
      },
    ],
    featureSectionHeading: "Core system workflows",
    featureRows: [
      {
        title: "Live System Integration",
        summary: `We architect ${label} directly around your real operational state—so models read live databases and trigger verified actions safely.`,
        bulletGroups: [
          {
            heading: "Operational Scope",
            items: [
              override.capabilities[0],
              override.capabilities[1],
              "Idempotent webhook and queue-backed execution",
            ],
          },
          {
            heading: "Target Systems",
            items: [
              "CRMs, ERPs, and customer ticketing systems",
              "Internal PostgreSQL and warehouse databases",
              "Document stores and approval notification channels",
            ],
          },
        ],
      },
      {
        title: "Multi-Step Reasoning & Verification",
        summary: `Complex workflows require clarification, schema checks, and auditability across ${override.workflowFocus}.`,
        bulletGroups: [
          {
            heading: "Reliability Safeguards",
            items: [
              override.capabilities[2],
              "Structured retry and fallback model routing",
              "Human escalation queues for low-confidence cases",
            ],
          },
          {
            heading: "Supported Stack",
            items: override.stack.slice(0, 4),
          },
        ],
      },
    ],
    metricsHeading: "Architecture standards across every deployment",
    metrics: override.metrics,
    environmentsHeading: "Execution & Governance Layers",
    environmentRows: [
      {
        monoTag: "BUILT FOR PRODUCTION CONTROL",
        title: "Scoped Tool & API Access",
        summary:
          "Every autonomous or assisted step operates inside explicit role permissions with parameterized payloads and typed return validation.",
        specs: [
          "Strict read vs write permission separation",
          "Dry-run staging sandbox before production cutover",
          "Complete step-by-step execution traces and latency logs",
        ],
        stackNote: override.stack.join(", "),
      },
      {
        monoTag: "EVALUATION & OBSERVABILITY",
        title: "Continuous Quality Monitoring",
        summary:
          "Maintain dependable output quality over time with benchmark test sets, prompt versioning, and structured telemetry alerts.",
        specs: [
          "Regression evaluation suites on real anonymized edge cases",
          "Token, latency, and cost breakdown by workflow step",
          "Clean handover documentation and team runbooks",
        ],
        stackNote: "OpenTelemetry, Structured Evals, Automated Alerts",
      },
    ],
    bottomCtaTitle: `Deploy ${label} with Kavya AI Solution`,
    bottomCtaLabel: "Book a Demo",
  };
}

function buildTemplateC(override: RouteOverride, href: string): TemplateCContent {
  const navMeta = findNavMeta(href);
  const label = navMeta?.item.label || override.heroTitle;
  const siblings = navMeta?.siblings || [];

  const fallbackRelated = [
    {
      badge: "CAPABILITY",
      systemPair: "Custom AI Agents",
      category: "Architecture",
      title: "Designing Tool-Calling Agents With Guardrails",
      href: "/services/custom-ai-agents",
    },
    {
      badge: "PIPELINE",
      systemPair: "Hybrid RAG",
      category: "Retrieval",
      title: "Citation-Grounded Retrieval Over Internal Knowledge",
      href: "/services/retrieval-augmented-generation",
    },
    {
      badge: "DELIVERY",
      systemPair: "How We Work",
      category: "Process",
      title: "From Technical Discovery to Production Hardening",
      href: "/company/how-we-work",
    },
  ];

  const relatedCards =
    siblings.length >= 3
      ? siblings.map((s) => ({
          badge: "CAPABILITY",
          systemPair: s.label,
          category: navMeta?.categoryTitle || "Kavya AI",
          title: s.description || `Explore ${s.label} engineering scope`,
          href: s.href,
        }))
      : fallbackRelated;

  return {
    template: "template-c",
    eyebrow: override.eyebrow,
    heroTitle: override.heroTitle,
    heroSubtitle: override.heroSubtitle,
    heroCtaLabel: override.primaryCta,
    heroImage: "/images/page-telemetry.jpg",
    stackBadges: override.stack,
    overviewHeading: label,
    overviewSubtitle: `Production-grade ${override.domainNoun} built around ${override.workflowFocus}.`,
    overviewItems: [
      {
        title: "Structured Ingestion & Context",
        description: override.capabilities[0],
      },
      {
        title: "Verified Logic & Execution",
        description: override.capabilities[1],
      },
      {
        title: "Traceable Monitoring & Governance",
        description: override.capabilities[2],
      },
    ],
    architectureHeading: `Reliability Is Engineered Into Every Layer`,
    architectureSubtitle: `Precision comes from combining clean software architecture, grounded data retrieval, and human-verified exception paths.`,
    architectureSteps: [
      {
        title: "Deterministic API & Data Layer",
        description:
          "Schema-enforced inputs, transactional writes, and strict role permissions ensure downstream software stays clean and consistent.",
      },
      {
        title: "Context-Aware AI Reasoning",
        description:
          "Specialized models perform classification, synthesis, extraction, and planning grounded in verified records rather than open guesses.",
      },
      {
        title: "Human-in-the-Loop Governance",
        description:
          "Clear approval queues, full trace logs, and continuous evaluation checks keep operators firmly in control.",
      },
    ],
    principleStatement:
      "We build AI software the way critical infrastructure should be built: deterministic boundaries around every model call, full trace visibility in production, and zero opaque vendor lock-in.",
    principleAuthor: "Kavya AI Solution",
    principleRole: "SYSTEMS ARCHITECTURE STANDARD",
    walkthroughHeading: `${label} Execution Walkthrough`,
    walkthroughs: [
      {
        tag: "intake-and-triage",
        title: "Stage 1 · Structured Intake & Context Assembly",
        stages: [
          {
            label: "Input Normalized",
            detail: "Incoming request validated against typed schema constraints.",
          },
          {
            label: "Permissions Checked",
            detail: "User role and tenant boundary verified prior to data fetch.",
          },
          {
            label: "Context Retrieved",
            detail: "Relevant database rows and cited records assembled.",
          },
        ],
        traceOutput: "status: context_verified · latency: 118ms · acl_scope: matched",
      },
      {
        tag: "policy-verified-action",
        title: "Stage 2 · Grounded Reasoning & Validation",
        stages: [
          {
            label: "Model Execution",
            detail: "Structured JSON output generated with confidence score.",
          },
          {
            label: "Rule Verification",
            detail: "Business invariants and schema types checked deterministically.",
          },
          {
            label: "Action Routed",
            detail: "Committed cleanly via API or queued for human approval.",
          },
        ],
        traceOutput: "status: validated_ok · schema_check: passed · fallback: none",
      },
      {
        tag: "observability-and-evals",
        title: "Stage 3 · Live Telemetry & Audit Trail",
        stages: [
          {
            label: "Trace Logged",
            detail: "Full prompt, retrieved context, and tool payload archived.",
          },
          {
            label: "Cost & SLA Tracked",
            detail: "Per-execution token usage and response latency recorded.",
          },
          {
            label: "Eval Regression",
            detail: "Edge cases promoted into continuous benchmark datasets.",
          },
        ],
        traceOutput: "status: audited · retention: tenant_isolated · eval_pass: 100%",
      },
    ],
    relatedCards,
    bottomCtaTitle: `The future of your ${label.toLowerCase()} stack starts here`,
    bottomCtaLabel: "Book A Demo",
  };
}

export function getSubpageContent(href: string): SubpageConfig | null {
  const override = ROUTE_OVERRIDES[href];
  if (!override) return null;

  if (override.template === "template-a") {
    return buildTemplateA(override, href);
  }
  if (override.template === "template-b") {
    return buildTemplateB(override, href);
  }
  return buildTemplateC(override, href);
}
