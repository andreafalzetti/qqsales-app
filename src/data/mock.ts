export type Agent = {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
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
  },
  {
    id: "agent-2",
    name: "Marco Bianchi",
    email: "marco.bianchi@venditori.ai",
    role: "Solutions Partner",
    team: "Velocity",
  },
  {
    id: "agent-3",
    name: "Giulia Conti",
    email: "giulia.conti@venditori.ai",
    role: "Sales Engineer",
    team: "Atlas",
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
  },
];
