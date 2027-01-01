export interface DropdownColumn {
  label?: string;
  links: { label: string; href: string }[];
}

export interface DropdownMedia {
  type: "image" | "laptop-ui";
  src?: string;
  title?: string;
  href?: string;
}

export interface NavItem {
  id: string;
  label: string;
  columns: DropdownColumn[];
  media: DropdownMedia[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "frontier-data",
    label: "Frontier Data",
    columns: [
      {
        links: [
          { label: "RL Environments", href: "#process" },
          { label: "Off The Shelf", href: "#stack" },
          { label: "Experts", href: "#flywheel" },
          { label: "For Physical AI", href: "#security" },
          { label: "For Government", href: "#security" },
        ],
      },
    ],
    media: [
      {
        type: "image",
        src: "/images/dropdown-frontier.jpg",
        href: "#process",
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    columns: [
      {
        links: [
          { label: "Enterprise", href: "#stack" },
          { label: "US Public Sector", href: "#security" },
          { label: "Global Public Sector", href: "#security" },
        ],
      },
      {
        label: "By Industry",
        links: [
          { label: "Insurance", href: "#testimonials" },
          { label: "Healthcare", href: "#trust" },
          { label: "National Security", href: "#security" },
        ],
      },
    ],
    media: [
      {
        type: "image",
        src: "/images/dropdown-solutions.jpg",
        href: "#stack",
      },
    ],
  },
  {
    id: "test-evals",
    label: "Test & Evals",
    columns: [
      {
        links: [
          { label: "Model Developers", href: "#differentiators" },
          { label: "Public Sector", href: "#security" },
          { label: "Enterprise", href: "#differentiators" },
          { label: "Frontier Leaderboards", href: "#flywheel" },
        ],
      },
    ],
    media: [
      {
        type: "laptop-ui",
        href: "#differentiators",
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    columns: [
      {
        label: "Research",
        links: [
          { label: "Research Papers", href: "#dialect" },
          { label: "Labs", href: "#dialect" },
          { label: "Research Blog", href: "#flywheel" },
          { label: "Research Careers", href: "/demo" },
        ],
      },
    ],
    media: [
      {
        type: "image",
        src: "/images/dropdown-research.jpg",
        href: "#dialect",
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    columns: [
      {
        label: "Discover",
        links: [
          { label: "About", href: "#trust" },
          { label: "Contact us", href: "/demo" },
          { label: "Careers", href: "/demo" },
          { label: "Blog", href: "#testimonials" },
        ],
      },
      {
        label: "Resources",
        links: [
          { label: "Security", href: "#security" },
          { label: "Events", href: "/demo" },
          { label: "Partnerships", href: "#testimonials" },
          { label: "Documentation", href: "#differentiators" },
        ],
      },
    ],
    media: [
      {
        type: "image",
        src: "/images/dropdown-tank.jpg",
        title: "Read the Agentic Planning eBook",
        href: "/demo",
      },
      {
        type: "image",
        src: "/images/dropdown-globe.jpg",
        title: "Arabic-First AI: Building From the Ground Up",
        href: "/demo",
      },
    ],
  },
];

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
    badge: "SGP 1 OF 4",
    title: "Connect Data",
    description:
      "Connect to enterprise data from your sources, wherever they live. Our engine ingests, labels, and structures it, getting it AI-ready with your data staying right where it is.",
    badgeBg: "#282C4A",
    badgeText: "#C7D2FE",
    accentColor: "#636AA6",
  },
  {
    badge: "SGP 2 OF 4",
    title: "Build + Execute",
    description:
      "Deploy, host, and orchestrate agents that reason over your data. Implementation supports long-running async workflows, multi-agent coordination, and any model ",
    highlight: "(again with no vendor lock-in).",
    badgeBg: "#163523",
    badgeText: "#A7F3D0",
    accentColor: "#2F6844",
  },
  {
    badge: "SGP 3 OF 4",
    title: "Evaluate + Monitor",
    description:
      "Automated and human feedback is received to manage, debug, and improve agent performance through semantic layer monitoring, evaluation scoring, and full trace transparency, so you get visibility in real time.",
    badgeBg: "#C7B29B",
    badgeText: "#111111",
    accentColor: "#C7B29B",
  },
  {
    badge: "SGP 4 OF 4",
    title: "Learn + Improve",
    description:
      "Human feedback is ingested back into the model engine as a learning signal. Operations telemetry becomes training data, making the agent self-improving over time, so your systems keep pace with the frontier without rebuilding from scratch.",
    badgeBg: "#7D6496",
    badgeText: "#111111",
    accentColor: "#8A6EA6",
  },
];

export const STACK_CARDS = [
  {
    id: "data",
    title: "Your data",
    color: "#6D5A82",
    description:
      "Connect to data sources like Confluence, SharePoint, S3, and more. SGP structures that data through optimized bespoke pipelines, not a generic one.",
  },
  {
    id: "cloud",
    title: "Your Cloud",
    color: "#AA957D",
    description:
      "Deploy securely within your own VPC. Full support for AWS, Azure, and GCP with enterprise-grade governance at every layer.",
  },
  {
    id: "models",
    title: "Your models",
    color: "#6E8BA5",
    description:
      "Test, fine-tune, and deploy across all major models — OpenAI, Google, Meta, Mistral, and more. Switch without rebuilding. Optimize without starting over.",
  },
];

export const TRUST_CARDS = [
  {
    title: "All Your Data. AI-Ready.",
    description:
      "Every agent is built and tested against your specific enterprise standards — your workflows, your rules, your definition of good — before it ever touches production.",
  },
  {
    title: "Agent execution + operation",
    description:
      "Scale manages the full complexity of running agents at enterprise scale — long running, async, and multi-agent workflows — so your team can focus on outcomes, not operations.",
  },
  {
    title: "Reliable and trustworthy deployment",
    description:
      "Every agent that goes into production comes with a full audit trail, source-cited outputs, and enterprise-specific oversight built in so you always know what your AI did and why.",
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
    label: "USAGE BECOMES DATA",
    accent: "#7D6496",
    headline:
      "Every query, decision, and outcome is captured and structured automatically. Nothing is wasted.",
  },
  {
    counter: "02  |  04",
    label: "HUMAN IN THE LOOP",
    accent: "#AA957D",
    headline:
      "Capture human feedback and transform raw usage signals into structured, high-quality data.",
  },
  {
    counter: "03  |  04",
    label: "DATA FUELS IMPROVEMENT",
    accent: "#193823",
    headline:
      "Real usage data is converted into targeted improvements; no manual work, no waiting.",
  },
  {
    counter: "04  |  04",
    label: "IMPROVEMENT COMPOUNDS",
    accent: "#6E8BA5",
    headline:
      "Higher-quality agents get used more. More usage generates better data. The cycle continues.",
  },
];

export type DiffProviderKey = "sgp" | "openSource" | "inHouse" | "modelBuilder";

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
  { key: "sgp", label: "Scale AI SGP", primary: true },
  { key: "openSource", label: "Open Source" },
  { key: "inHouse", label: "In House Builds" },
  { key: "modelBuilder", label: "Model Builder" },
];

export const DIFFERENTIATOR_ROWS: DiffRow[] = [
  {
    capability: "Long-running async agents",
    cells: {
      sgp: {
        supported: true,
        note: "SGP’s Agentic Infrastructure layer (Agentex and AgentOps) natively enables long-running agents designed for complex tasks.",
      },
      openSource: {
        supported: false,
        note: "Open source frameworks lack the managed infrastructure and enterprise support needed for reliable, long-running async agents at production scale.",
      },
      inHouse: {
        supported: true,
        note: "Success depends on your team’s internal bandwidth and expertise to build and maintain this infrastructure.",
      },
      modelBuilder: {
        supported: false,
        note: "Model providers expose stateless inference APIs and lightweight assistants rather than durable enterprise agent orchestration.",
      },
    },
  },
  {
    capability: "Continuous learning flywheel",
    cells: {
      sgp: {
        supported: true,
        note: "SGP automatically captures telemetry and expert feedback into structured training signals so every workflow compounds accuracy over time.",
      },
      openSource: {
        supported: true,
        note: "Requires stitching together separate logging, annotation, and fine-tuning pipelines manually.",
      },
      inHouse: {
        supported: true,
        note: "Possible internally, but demands dedicated ML ops teams and continuous labeling infrastructure.",
      },
      modelBuilder: {
        supported: true,
        note: "Limited to provider-specific ecosystems with minimal visibility into domain-specific decision trees.",
      },
    },
  },
  {
    capability: "Built-in evaluation & benchmarking",
    cells: {
      sgp: {
        supported: true,
        note: "Backed by Scale’s industry-leading evaluation suites, automated rubric scoring, and real-time regression tracking before deployment.",
      },
      openSource: {
        supported: true,
        note: "Basic community eval harnesses exist, but lack curated enterprise rubrics and expert human calibration.",
      },
      inHouse: {
        supported: false,
        note: "Teams often ship without standardized evaluation datasets, leading to silent quality regressions.",
      },
      modelBuilder: {
        supported: false,
        note: "Focuses on general-purpose model benchmarks rather than your enterprise workflows and acceptance criteria.",
      },
    },
  },
  {
    capability: "Enterprise compliance & governance",
    cells: {
      sgp: {
        supported: true,
        note: "Built for DoD IL4, FedRAMP High, SOC 2 Type II, and ISO 27001 with full audit trails and VPC deployment.",
      },
      openSource: {
        supported: false,
        note: "No native RBAC, compliance attestations, or source-cited enterprise audit trails out of the box.",
      },
      inHouse: {
        supported: true,
        note: "Can meet internal controls, though certifying custom AI orchestration layers takes significant security engineering.",
      },
      modelBuilder: {
        supported: false,
        note: "Data governance stops at the API boundary without unified multi-model policy enforcement.",
      },
    },
  },
  {
    capability: "Human-in-the-loop oversight",
    cells: {
      sgp: {
        supported: true,
        note: "Native annotation queues, escalation guardrails, and expert review loops integrated directly into AgentOps.",
      },
      openSource: {
        supported: false,
        note: "Lacks integrated expert review UIs and structured adjudication workflows.",
      },
      inHouse: {
        supported: false,
        note: "Requires building custom review dashboards, routing rules, and feedback storage from scratch.",
      },
      modelBuilder: {
        supported: true,
        note: "Offers basic prompt feedback thumbs-up/down without structured enterprise rubric workflows.",
      },
    },
  },
];

export const SECURITY_BADGES = [
  "DoD IL4 Provisional Authorization",
  "SOC 2 Type II",
  "ISO 27001",
  "FedRAMP High Authorized",
];

export interface TestimonialItem {
  id: string;
  company: string;
  quote: string;
  author: string;
  roleBadge: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "time",
    company: "TIME",
    quote:
      "“We have a lot more to do. We have an exciting roadmap ahead that we will be announcing shortly, and we're going to continue to be partnering with Scale AI, and I'm really excited about that.”",
    author: "Jessica Sibley",
    roleBadge: "CEO, TIME",
  },
  {
    id: "global-atlantic",
    company: "Global Atlantic",
    quote:
      "“We wanted to not just stand up a demo or POC, but deploy production-ready use cases and infrastructure. With Scale GenAI Platform, we were able to quickly launch our first use case: a GenAI solution that makes it easy for users across Global Atlantic to get information out of our Enterprise Data Hub. This is enabling data-driven decision making and shortening the time to insights from days or...”",
    author: "Padma Elmgart",
    roleBadge: "CTO, GLOBAL ATLANTIC",
  },
  {
    id: "howard-hughes",
    company: "Howard Hughes",
    quote:
      "“Scale AI is really the backbone of our AI success. It's critical and I'm excited to keep building forward that relationship and delivering more for Howard Hughes.”",
    author: "Carlos Olea",
    roleBadge: "CFO, HOWARD HUGHES",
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
