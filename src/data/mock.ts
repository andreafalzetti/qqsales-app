export type AgentMetrics = {
  dealsWon: number;
  dealsInProgress: number;
  revenue: string;
  quota: string;
  quotaAttainment: number;
  avgDealSize: string;
  winRate: number;
  activitiesThisWeek: number;
};

export type Agent = {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
  metrics: AgentMetrics;
};

export type QuickLink = {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: "calendar" | "inbox" | "chart" | "users" | "folder" | "settings" | "help" | "book";
};

export type ProjectDocument = {
  id: string;
  title: string;
  type: "pdf" | "doc" | "sheet" | "slide";
  url: string;
  updatedAt: string;
};

export type ProjectLink = {
  id: string;
  title: string;
  url: string;
  category: "crm" | "tool" | "external";
};

export type ProjectRule = {
  id: string;
  title: string;
  description: string;
};

export type ProjectAgreement = {
  id: string;
  title: string;
  status: "signed" | "pending" | "expired";
  signedAt?: string;
  expiresAt?: string;
};

export type ProjectContent = {
  documents: ProjectDocument[];
  links: ProjectLink[];
  rules: ProjectRule[];
  agreements: ProjectAgreement[];
};

export type Project = {
  id: string;
  name: string;
  partner: string;
  category: string;
  acv: string;
  status: "Live" | "Onboarding" | "Pilot" | "Planning";
  onboarding: "Complete" | "In progress" | "Pending";
  members: string[];
  content: ProjectContent;
};

export type TeamMetrics = {
  pipeline: string;
  conversion: string;
  velocity: string;
  expansion: string;
};

export const agents: Agent[] = [
  {
    id: "agent-1",
    name: "Elena Rossi",
    email: "agent@quantumquarz.ai",
    role: "Account Executive",
    team: "Echelon",
    metrics: {
      dealsWon: 12,
      dealsInProgress: 8,
      revenue: "€186k",
      quota: "€200k",
      quotaAttainment: 93,
      avgDealSize: "€15.5k",
      winRate: 38,
      activitiesThisWeek: 47,
    },
  },
  {
    id: "agent-2",
    name: "Marco Bianchi",
    email: "marco.bianchi@venditori.ai",
    role: "Solutions Partner",
    team: "Velocity",
    metrics: {
      dealsWon: 8,
      dealsInProgress: 5,
      revenue: "€142k",
      quota: "€180k",
      quotaAttainment: 79,
      avgDealSize: "€17.8k",
      winRate: 42,
      activitiesThisWeek: 32,
    },
  },
  {
    id: "agent-3",
    name: "Giulia Conti",
    email: "giulia.conti@venditori.ai",
    role: "Sales Engineer",
    team: "Atlas",
    metrics: {
      dealsWon: 6,
      dealsInProgress: 4,
      revenue: "€98k",
      quota: "€150k",
      quotaAttainment: 65,
      avgDealSize: "€16.3k",
      winRate: 35,
      activitiesThisWeek: 28,
    },
  },
];

export const quickLinks: QuickLink[] = [
  {
    id: "ql-1",
    title: "Calendar",
    description: "View meetings and schedule",
    url: "#",
    icon: "calendar",
  },
  {
    id: "ql-2",
    title: "Inbox",
    description: "Messages and notifications",
    url: "#",
    icon: "inbox",
  },
  {
    id: "ql-3",
    title: "Reports",
    description: "Analytics and insights",
    url: "#",
    icon: "chart",
  },
  {
    id: "ql-4",
    title: "Team",
    description: "Colleagues and contacts",
    url: "#",
    icon: "users",
  },
  {
    id: "ql-5",
    title: "Resources",
    description: "Documents and playbooks",
    url: "#",
    icon: "folder",
  },
  {
    id: "ql-6",
    title: "Training",
    description: "Courses and certifications",
    url: "#",
    icon: "book",
  },
];

export const teamMetrics: Record<string, TeamMetrics> = {
  Echelon: {
    pipeline: "€1.8M",
    conversion: "41%",
    velocity: "21d",
    expansion: "118% NRR",
  },
  Velocity: {
    pipeline: "€1.2M",
    conversion: "37%",
    velocity: "24d",
    expansion: "111% NRR",
  },
  Atlas: {
    pipeline: "€950k",
    conversion: "33%",
    velocity: "27d",
    expansion: "104% NRR",
  },
};

export const projects: Project[] = [
  {
    id: "proj-1",
    name: "Nimbus Analytics",
    partner: "Cloud intelligence",
    category: "Data Ops",
    acv: "€48k ARR",
    status: "Live",
    onboarding: "Complete",
    members: ["agent-1", "agent-2"],
    content: {
      documents: [
        { id: "doc-1", title: "Sales Playbook", type: "pdf", url: "#", updatedAt: "2024-11-15" },
        { id: "doc-2", title: "Product Overview Deck", type: "slide", url: "#", updatedAt: "2024-11-10" },
        { id: "doc-3", title: "Pricing Calculator", type: "sheet", url: "#", updatedAt: "2024-10-28" },
        { id: "doc-4", title: "Technical Specs", type: "doc", url: "#", updatedAt: "2024-10-20" },
      ],
      links: [
        { id: "link-1", title: "Salesforce Opportunity", url: "#", category: "crm" },
        { id: "link-2", title: "HubSpot Deal", url: "#", category: "crm" },
        { id: "link-3", title: "Demo Environment", url: "#", category: "tool" },
        { id: "link-4", title: "Partner Portal", url: "#", category: "external" },
      ],
      rules: [
        { id: "rule-1", title: "Lead Registration", description: "All leads must be registered within 48 hours of first contact" },
        { id: "rule-2", title: "Discount Authority", description: "Maximum 15% discount without approval. Higher discounts require partner manager sign-off" },
        { id: "rule-3", title: "Deal Protection", description: "Registered deals are protected for 90 days from registration date" },
      ],
      agreements: [
        { id: "agr-1", title: "Partner Agreement", status: "signed", signedAt: "2024-01-15", expiresAt: "2025-01-15" },
        { id: "agr-2", title: "NDA", status: "signed", signedAt: "2024-01-10", expiresAt: "2026-01-10" },
        { id: "agr-3", title: "Commission Schedule", status: "signed", signedAt: "2024-02-01" },
      ],
    },
  },
  {
    id: "proj-2",
    name: "Sierra Security",
    partner: "Zero-trust platform",
    category: "Security",
    acv: "€64k ARR",
    status: "Onboarding",
    onboarding: "In progress",
    members: ["agent-1"],
    content: {
      documents: [
        { id: "doc-5", title: "Security Sales Guide", type: "pdf", url: "#", updatedAt: "2024-11-12" },
        { id: "doc-6", title: "Compliance Checklist", type: "sheet", url: "#", updatedAt: "2024-11-08" },
        { id: "doc-7", title: "Implementation Timeline", type: "doc", url: "#", updatedAt: "2024-11-01" },
      ],
      links: [
        { id: "link-5", title: "Salesforce Pipeline", url: "#", category: "crm" },
        { id: "link-6", title: "Security Demo Portal", url: "#", category: "tool" },
        { id: "link-7", title: "Certification Training", url: "#", category: "external" },
      ],
      rules: [
        { id: "rule-4", title: "Security Clearance", description: "Sales engineers must complete security certification before customer demos" },
        { id: "rule-5", title: "POC Requirements", description: "All POCs require signed evaluation agreement and defined success criteria" },
      ],
      agreements: [
        { id: "agr-4", title: "Reseller Agreement", status: "pending" },
        { id: "agr-5", title: "NDA", status: "signed", signedAt: "2024-10-15", expiresAt: "2026-10-15" },
      ],
    },
  },
  {
    id: "proj-3",
    name: "VoltEdge",
    partner: "Edge compute",
    category: "Infrastructure",
    acv: "€72k ARR",
    status: "Pilot",
    onboarding: "Pending",
    members: ["agent-3"],
    content: {
      documents: [
        { id: "doc-8", title: "Edge Computing Overview", type: "slide", url: "#", updatedAt: "2024-11-05" },
        { id: "doc-9", title: "ROI Calculator", type: "sheet", url: "#", updatedAt: "2024-10-30" },
      ],
      links: [
        { id: "link-8", title: "Partner Dashboard", url: "#", category: "tool" },
        { id: "link-9", title: "Technical Documentation", url: "#", category: "external" },
      ],
      rules: [
        { id: "rule-6", title: "Pilot Duration", description: "Standard pilot period is 30 days with option to extend to 45 days" },
        { id: "rule-7", title: "Technical Support", description: "Partner provides L1 support, escalate L2+ to vendor" },
      ],
      agreements: [
        { id: "agr-6", title: "Pilot Agreement", status: "pending" },
      ],
    },
  },
  {
    id: "proj-4",
    name: "LumenDesk",
    partner: "Customer success suite",
    category: "CX",
    acv: "€38k ARR",
    status: "Live",
    onboarding: "Complete",
    members: [],
    content: {
      documents: [
        { id: "doc-10", title: "CX Sales Playbook", type: "pdf", url: "#", updatedAt: "2024-11-18" },
        { id: "doc-11", title: "Integration Guide", type: "doc", url: "#", updatedAt: "2024-11-10" },
        { id: "doc-12", title: "Customer Success Stories", type: "slide", url: "#", updatedAt: "2024-10-25" },
      ],
      links: [
        { id: "link-10", title: "HubSpot CRM", url: "#", category: "crm" },
        { id: "link-11", title: "Product Demo", url: "#", category: "tool" },
        { id: "link-12", title: "Help Center", url: "#", category: "external" },
      ],
      rules: [
        { id: "rule-8", title: "Free Trial", description: "14-day free trial available for qualified prospects" },
        { id: "rule-9", title: "Implementation", description: "Standard implementation included up to 50 users" },
      ],
      agreements: [
        { id: "agr-7", title: "Referral Agreement", status: "signed", signedAt: "2024-03-01", expiresAt: "2025-03-01" },
      ],
    },
  },
  {
    id: "proj-5",
    name: "Helio Compute",
    partner: "GPU as a Service",
    category: "AI/ML",
    acv: "€90k ARR",
    status: "Planning",
    onboarding: "Pending",
    members: [],
    content: {
      documents: [
        { id: "doc-13", title: "GPU Pricing Guide", type: "sheet", url: "#", updatedAt: "2024-11-20" },
        { id: "doc-14", title: "AI/ML Use Cases", type: "slide", url: "#", updatedAt: "2024-11-15" },
      ],
      links: [
        { id: "link-13", title: "Compute Dashboard", url: "#", category: "tool" },
        { id: "link-14", title: "API Documentation", url: "#", category: "external" },
      ],
      rules: [
        { id: "rule-10", title: "Minimum Commitment", description: "12-month minimum commitment required for GPU reservations" },
        { id: "rule-11", title: "Usage-Based Billing", description: "Overage billed at 1.2x standard rate" },
      ],
      agreements: [
        { id: "agr-8", title: "Partner Agreement", status: "pending" },
        { id: "agr-9", title: "NDA", status: "pending" },
      ],
    },
  },
  {
    id: "proj-6",
    name: "Pulseboard",
    partner: "Product analytics",
    category: "Product",
    acv: "€42k ARR",
    status: "Pilot",
    onboarding: "In progress",
    members: ["agent-2"],
    content: {
      documents: [
        { id: "doc-15", title: "Analytics Playbook", type: "pdf", url: "#", updatedAt: "2024-11-17" },
        { id: "doc-16", title: "Integration Specs", type: "doc", url: "#", updatedAt: "2024-11-12" },
        { id: "doc-17", title: "Competitive Comparison", type: "sheet", url: "#", updatedAt: "2024-11-05" },
      ],
      links: [
        { id: "link-15", title: "Salesforce Deals", url: "#", category: "crm" },
        { id: "link-16", title: "Sandbox Environment", url: "#", category: "tool" },
        { id: "link-17", title: "Developer Docs", url: "#", category: "external" },
      ],
      rules: [
        { id: "rule-12", title: "Data Limits", description: "Standard tier includes 10M events/month" },
        { id: "rule-13", title: "Support SLA", description: "Response within 4 hours for P1, 24 hours for P2" },
      ],
      agreements: [
        { id: "agr-10", title: "Pilot Agreement", status: "signed", signedAt: "2024-10-01", expiresAt: "2024-12-31" },
        { id: "agr-11", title: "Data Processing Agreement", status: "signed", signedAt: "2024-10-01" },
      ],
    },
  },
];
