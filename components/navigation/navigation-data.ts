import {
  Bot,
  Workflow,
  Database,
  Code2,
  MessageSquare,
  Plug,
  Cog,
  TrendingUp,
  Headphones,
  BookOpen,
  FileText,
  Layers,
  HeartPulse,
  ShoppingBag,
  Cpu,
  Briefcase,
  GraduationCap,
  FileCode2,
  Compass,
  HelpCircle,
  Newspaper,
  Building2,
  GitBranch,
  Handshake,
  Mail,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

export interface NavCategoryGroup {
  id: string;
  title?: string;
  icon?: LucideIcon;
  items: NavLinkItem[];
}

export interface NavEditorialBanner {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export interface TopNavCategory {
  id: "services" | "solutions" | "industries" | "resources" | "company";
  label: string;
  layout: "multi-group" | "described-list" | "simple-grid";
  groups: NavCategoryGroup[];
  banner: NavEditorialBanner;
}

export const NAVIGATION_DATA: TopNavCategory[] = [
  {
    id: "services",
    label: "Services",
    layout: "multi-group",
    groups: [
      {
        id: "ai-agents-systems",
        title: "AI Agents & Systems",
        icon: Bot,
        items: [
          { label: "Custom AI Agents", href: "/services/custom-ai-agents" },
          { label: "Multi-Agent Systems", href: "/services/multi-agent-systems" },
          { label: "Agentic AI Solutions", href: "/services/agentic-ai-solutions" },
          { label: "AI Assistants", href: "/services/ai-assistants" },
        ],
      },
      {
        id: "ai-automation",
        title: "AI Automation",
        icon: Workflow,
        items: [
          { label: "Business Process Automation", href: "/services/business-process-automation" },
          { label: "Workflow Automation", href: "/services/workflow-automation" },
          { label: "Intelligent Process Automation", href: "/services/intelligent-process-automation" },
        ],
      },
      {
        id: "rag-knowledge",
        title: "RAG & Knowledge Systems",
        icon: Database,
        items: [
          { label: "Retrieval-Augmented Generation", href: "/services/retrieval-augmented-generation" },
          { label: "Enterprise Knowledge Assistants", href: "/services/enterprise-knowledge-assistants" },
          { label: "Semantic & Hybrid Search", href: "/services/semantic-hybrid-search" },
          { label: "Document Intelligence", href: "/services/document-intelligence" },
        ],
      },
      {
        id: "custom-ai-dev",
        title: "Custom AI Development",
        icon: Code2,
        items: [
          { label: "SaaS Platform Development", href: "/services/saas-platform-development" },
          { label: "Custom AI Applications", href: "/services/custom-ai-applications" },
          { label: "AI-powered Web Applications", href: "/services/ai-powered-web-applications" },
          { label: "Backend & API Development", href: "/services/backend-api-development" },
        ],
      },
      {
        id: "ai-chatbots",
        title: "AI Chatbots & Assistants",
        icon: MessageSquare,
        items: [
          { label: "Customer Support Chatbots", href: "/services/customer-support-chatbots" },
          { label: "Conversational AI", href: "/services/conversational-ai" },
          { label: "Internal AI Assistants", href: "/services/internal-ai-assistants" },
        ],
      },
      {
        id: "ai-integration",
        title: "AI Integration",
        icon: Plug,
        items: [
          { label: "LLM Integration", href: "/services/llm-integration" },
          { label: "Third-party API Integration", href: "/services/third-party-api-integration" },
          { label: "Database & AI Integration", href: "/services/database-ai-integration" },
        ],
      },
    ],
    banner: {
      eyebrow: "AI Engineering",
      title: "Production-grade AI systems built around your operations",
      description:
        "From autonomous multi-agent orchestration to enterprise RAG pipelines, we engineer reliable software that integrates directly with your stack.",
      ctaLabel: "Discuss your architecture",
      ctaHref: "/demo",
      imageSrc: "/images/nav-services.jpg",
      imageAlt: "Abstract dark geometric AI systems architecture",
    },
  },
  {
    id: "solutions",
    label: "Solutions",
    layout: "described-list",
    groups: [
      {
        id: "solutions-core",
        title: "Applied Enterprise Solutions",
        items: [
          {
            label: "Business Process Automation",
            href: "/solutions/business-process-automation",
            icon: Cog,
            description:
              "Eliminate repetitive manual handoffs with deterministic workflows backed by LLM reasoning.",
          },
          {
            label: "Sales & Lead Automation",
            href: "/solutions/sales-lead-automation",
            icon: TrendingUp,
            description:
              "Automate lead qualification, CRM enrichment, and personalized outreach across revenue teams.",
          },
          {
            label: "AI Customer Support",
            href: "/solutions/ai-customer-support",
            icon: Headphones,
            description:
              "Resolve complex support inquiries accurately with policy-aware agents and human escalation.",
          },
          {
            label: "Enterprise Knowledge Assistant",
            href: "/solutions/enterprise-knowledge-assistant",
            icon: BookOpen,
            description:
              "Unify fragmented internal wikis, PDFs, and databases into cited, permission-scoped answers.",
          },
          {
            label: "Document Processing Automation",
            href: "/solutions/document-processing-automation",
            icon: FileText,
            description:
              "Extract, validate, and route structured data from contracts, invoices, and operational filings.",
          },
          {
            label: "AI-powered Business Systems",
            href: "/solutions/ai-powered-business-systems",
            icon: Layers,
            description:
              "End-to-end custom software platforms embedded with domain-specific models and guardrails.",
          },
        ],
      },
    ],
    banner: {
      eyebrow: "System Outcomes",
      title: "Designed for measurable operational leverage",
      description:
        "Every solution combines observable execution, strict data governance, and seamless integration into your existing business tools.",
      ctaLabel: "Explore a custom rollout",
      ctaHref: "/demo",
      imageSrc: "/images/nav-solutions.jpg",
      imageAlt: "Minimal dark aluminum enterprise infrastructure monoliths",
    },
  },
  {
    id: "industries",
    label: "Industries",
    layout: "described-list",
    groups: [
      {
        id: "industries-list",
        title: "Sector Expertise",
        items: [
          {
            label: "Healthcare & Pharmacy",
            href: "/industries/healthcare-pharmacy",
            icon: HeartPulse,
            description:
              "Clinical knowledge retrieval, prescription workflow automation, and compliant patient triage.",
          },
          {
            label: "E-commerce & Retail",
            href: "/industries/ecommerce-retail",
            icon: ShoppingBag,
            description:
              "Catalog intelligence, automated order resolution, and personalized guided shopping assistants.",
          },
          {
            label: "Technology & SaaS",
            href: "/industries/technology-saas",
            icon: Cpu,
            description:
              "In-product copilots, developer documentation search, and automated customer onboarding.",
          },
          {
            label: "Professional Services",
            href: "/industries/professional-services",
            icon: Briefcase,
            description:
              "Contract review automation, research synthesis, and institutional knowledge management.",
          },
          {
            label: "Education",
            href: "/industries/education",
            icon: GraduationCap,
            description:
              "Adaptive curriculum assistants, student support automation, and institutional search systems.",
          },
        ],
      },
    ],
    banner: {
      eyebrow: "Domain Adaptation",
      title: "Built for regulated and high-volume environments",
      description:
        "We tailor retrieval pipelines, evaluation rubrics, and access controls to the exact compliance and accuracy demands of your industry.",
      ctaLabel: "Talk with our team",
      ctaHref: "/demo",
      imageSrc: "/images/nav-industries.jpg",
      imageAlt: "Modern monochrome corporate glass towers in mist",
    },
  },
  {
    id: "resources",
    label: "Resources",
    layout: "simple-grid",
    groups: [
      {
        id: "learn",
        title: "Learn",
        items: [
          {
            label: "Blog & Insights",
            href: "/resources/blog-insights",
            icon: Newspaper,
            description: "Engineering perspectives on agents, RAG, and production AI.",
          },
          {
            label: "AI Guides",
            href: "/resources/ai-guides",
            icon: Compass,
            description: "Practical architecture playbooks for enterprise teams.",
          },
          {
            label: "Case Studies",
            href: "/resources/case-studies",
            icon: Layers,
            description: "System blueprints and deployment patterns across workflows.",
          },
        ],
      },
      {
        id: "technical",
        title: "Technical",
        items: [
          {
            label: "Technical Articles",
            href: "/resources/technical-articles",
            icon: FileCode2,
            description: "Deep dives on hybrid retrieval, evals, and orchestration.",
          },
          {
            label: "Documentation",
            href: "/resources/documentation",
            icon: BookOpen,
            description: "Integration references, API patterns, and system specs.",
          },
          {
            label: "FAQs",
            href: "/resources/faqs",
            icon: HelpCircle,
            description: "Common questions on security, timelines, and deployment.",
          },
        ],
      },
    ],
    banner: {
      eyebrow: "Knowledge Hub",
      title: "Engineering clarity before implementation",
      description:
        "Explore architecture guides, technical documentation, and answers on how we design, evaluate, and ship enterprise AI software.",
      ctaLabel: "Request technical briefing",
      ctaHref: "/demo",
      imageSrc: "/images/nav-services.jpg",
      imageAlt: "Minimal dark architectural geometric structure",
    },
  },
  {
    id: "company",
    label: "Company",
    layout: "simple-grid",
    groups: [
      {
        id: "organization",
        title: "Organization",
        items: [
          {
            label: "About Us",
            href: "/company/about-us",
            icon: Building2,
            description: "Who we are and our focus on production AI systems.",
          },
          {
            label: "Our Approach",
            href: "/company/our-approach",
            icon: Compass,
            description: "Engineering rigor, evaluation-first delivery, and reliability.",
          },
          {
            label: "How We Work",
            href: "/company/how-we-work",
            icon: GitBranch,
            description: "Discovery, architecture, integration, and ongoing optimization.",
          },
        ],
      },
      {
        id: "connect",
        title: "Connect",
        items: [
          {
            label: "Partnerships",
            href: "/company/partnerships",
            icon: Handshake,
            description: "Collaborating with technology and implementation partners.",
          },
          {
            label: "Contact Us",
            href: "/demo",
            icon: Mail,
            description: "Start a conversation with our solutions engineering team.",
          },
          {
            label: "Careers",
            href: "/company/careers",
            icon: Users,
            description: "Join engineers building real-world AI automation systems.",
          },
        ],
      },
    ],
    banner: {
      eyebrow: "Kavya AI Solution",
      title: "Real AI-powered business systems, engineered end-to-end",
      description:
        "We partner directly with leadership and engineering teams to turn complex operational workflows into dependable AI infrastructure.",
      ctaLabel: "Let's Talk",
      ctaHref: "/demo",
      imageSrc: "/images/nav-solutions.jpg",
      imageAlt: "Enterprise hardware and system architecture",
    },
  },
];

export const ROUTE_CATALOG = NAVIGATION_DATA.flatMap((cat) =>
  cat.groups.flatMap((group) =>
    group.items.map((item) => ({
      category: cat.label,
      groupTitle: group.title,
      ...item,
    }))
  )
);
