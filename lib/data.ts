// Synthetic SaaS metrics dataset
// Modelled on a typical B2B SaaS startup — 2 years of data (Jan 2023 – Dec 2024)

export type MonthlyMRR = {
  month: string;
  mrr: number;
  newMRR: number;
  churnedMRR: number;
};

export type ChurnData = {
  month: string;
  churnRate: number;   // percentage
  churned: number;     // customers lost
};

export type SignupData = {
  month: string;
  signups: number;
  cancellations: number;
  net: number;
};

export type PlanRevenue = {
  plan: string;
  mrr: number;
  customers: number;
  color: string;
};

export type KPIs = {
  mrr: number;
  mrrGrowth: number;
  activeUsers: number;
  activeUsersGrowth: number;
  churnRate: number;
  churnDelta: number;       // negative = improved
  trialConversion: number;  // percentage
  conversionDelta: number;
};

// ── Monthly MRR (Jan 2023 – Dec 2024) ────────────────────────────────────────
export const monthlyMRR: MonthlyMRR[] = [
  { month: "Jan '23", mrr: 12400,  newMRR: 2100, churnedMRR: 480  },
  { month: "Feb '23", mrr: 13800,  newMRR: 2400, churnedMRR: 520  },
  { month: "Mar '23", mrr: 15600,  newMRR: 2900, churnedMRR: 610  },
  { month: "Apr '23", mrr: 17200,  newMRR: 2800, churnedMRR: 590  },
  { month: "May '23", mrr: 19400,  newMRR: 3300, churnedMRR: 640  },
  { month: "Jun '23", mrr: 21800,  newMRR: 3600, churnedMRR: 720  },
  { month: "Jul '23", mrr: 24100,  newMRR: 3800, churnedMRR: 780  },
  { month: "Aug '23", mrr: 26900,  newMRR: 4200, churnedMRR: 830  },
  { month: "Sep '23", mrr: 30200,  newMRR: 4700, churnedMRR: 890  },
  { month: "Oct '23", mrr: 33800,  newMRR: 5100, churnedMRR: 940  },
  { month: "Nov '23", mrr: 37400,  newMRR: 5600, churnedMRR: 980  },
  { month: "Dec '23", mrr: 41200,  newMRR: 5900, churnedMRR: 1020 },
  { month: "Jan '24", mrr: 44800,  newMRR: 5400, churnedMRR: 1100 },
  { month: "Feb '24", mrr: 48600,  newMRR: 5800, churnedMRR: 1050 },
  { month: "Mar '24", mrr: 53100,  newMRR: 6400, churnedMRR: 1080 },
  { month: "Apr '24", mrr: 57900,  newMRR: 6900, churnedMRR: 1120 },
  { month: "May '24", mrr: 63200,  newMRR: 7400, churnedMRR: 1150 },
  { month: "Jun '24", mrr: 68800,  newMRR: 7800, churnedMRR: 1180 },
  { month: "Jul '24", mrr: 74600,  newMRR: 8100, churnedMRR: 1200 },
  { month: "Aug '24", mrr: 80900,  newMRR: 8700, churnedMRR: 1230 },
  { month: "Sep '24", mrr: 87400,  newMRR: 9200, churnedMRR: 1260 },
  { month: "Oct '24", mrr: 94200,  newMRR: 9800, churnedMRR: 1290 },
  { month: "Nov '24", mrr: 101400, newMRR: 10400, churnedMRR: 1310 },
  { month: "Dec '24", mrr: 108900, newMRR: 10800, churnedMRR: 1340 },
];

// ── Churn Rate ────────────────────────────────────────────────────────────────
export const churnData: ChurnData[] = [
  { month: "Jan '23", churnRate: 4.2, churned: 18 },
  { month: "Feb '23", churnRate: 4.0, churned: 19 },
  { month: "Mar '23", churnRate: 3.9, churned: 22 },
  { month: "Apr '23", churnRate: 3.7, churned: 24 },
  { month: "May '23", churnRate: 3.6, churned: 27 },
  { month: "Jun '23", churnRate: 3.4, churned: 29 },
  { month: "Jul '23", churnRate: 3.3, churned: 31 },
  { month: "Aug '23", churnRate: 3.1, churned: 34 },
  { month: "Sep '23", churnRate: 3.0, churned: 37 },
  { month: "Oct '23", churnRate: 2.9, churned: 40 },
  { month: "Nov '23", churnRate: 2.7, churned: 43 },
  { month: "Dec '23", churnRate: 2.6, churned: 46 },
  { month: "Jan '24", churnRate: 2.5, churned: 48 },
  { month: "Feb '24", churnRate: 2.4, churned: 50 },
  { month: "Mar '24", churnRate: 2.2, churned: 53 },
  { month: "Apr '24", churnRate: 2.1, churned: 56 },
  { month: "May '24", churnRate: 2.0, churned: 59 },
  { month: "Jun '24", churnRate: 1.9, churned: 62 },
  { month: "Jul '24", churnRate: 1.8, churned: 65 },
  { month: "Aug '24", churnRate: 1.7, churned: 68 },
  { month: "Sep '24", churnRate: 1.7, churned: 71 },
  { month: "Oct '24", churnRate: 1.6, churned: 74 },
  { month: "Nov '24", churnRate: 1.5, churned: 77 },
  { month: "Dec '24", churnRate: 1.4, churned: 80 },
];

// ── Signups vs Cancellations ──────────────────────────────────────────────────
export const signupData: SignupData[] = [
  { month: "Jan '23", signups: 48,  cancellations: 18, net: 30  },
  { month: "Feb '23", signups: 54,  cancellations: 19, net: 35  },
  { month: "Mar '23", signups: 63,  cancellations: 22, net: 41  },
  { month: "Apr '23", signups: 61,  cancellations: 24, net: 37  },
  { month: "May '23", signups: 72,  cancellations: 27, net: 45  },
  { month: "Jun '23", signups: 79,  cancellations: 29, net: 50  },
  { month: "Jul '23", signups: 84,  cancellations: 31, net: 53  },
  { month: "Aug '23", signups: 92,  cancellations: 34, net: 58  },
  { month: "Sep '23", signups: 103, cancellations: 37, net: 66  },
  { month: "Oct '23", signups: 112, cancellations: 40, net: 72  },
  { month: "Nov '23", signups: 124, cancellations: 43, net: 81  },
  { month: "Dec '23", signups: 131, cancellations: 46, net: 85  },
  { month: "Jan '24", signups: 122, cancellations: 48, net: 74  },
  { month: "Feb '24", signups: 131, cancellations: 50, net: 81  },
  { month: "Mar '24", signups: 144, cancellations: 53, net: 91  },
  { month: "Apr '24", signups: 156, cancellations: 56, net: 100 },
  { month: "May '24", signups: 168, cancellations: 59, net: 109 },
  { month: "Jun '24", signups: 177, cancellations: 62, net: 115 },
  { month: "Jul '24", signups: 184, cancellations: 65, net: 119 },
  { month: "Aug '24", signups: 197, cancellations: 68, net: 129 },
  { month: "Sep '24", signups: 209, cancellations: 71, net: 138 },
  { month: "Oct '24", signups: 222, cancellations: 74, net: 148 },
  { month: "Nov '24", signups: 236, cancellations: 77, net: 159 },
  { month: "Dec '24", signups: 248, cancellations: 80, net: 168 },
];

// ── Revenue by Plan ───────────────────────────────────────────────────────────
export const planRevenue: PlanRevenue[] = [
  { plan: "Starter",    mrr: 8200,  customers: 410, color: "#6366f1" },
  { plan: "Pro",        mrr: 48600, customers: 324, color: "#f59e0b" },
  { plan: "Business",   mrr: 31400, customers: 89,  color: "#10b981" },
  { plan: "Enterprise", mrr: 20700, customers: 18,  color: "#ec4899" },
];

// ── KPIs ──────────────────────────────────────────────────────────────────────
export const kpis: KPIs = {
  mrr:               108900,
  mrrGrowth:         164.3,
  activeUsers:       4280,
  activeUsersGrowth: 118.6,
  churnRate:         1.4,
  churnDelta:        -2.8,
  trialConversion:   23.4,
  conversionDelta:   4.2,
};
