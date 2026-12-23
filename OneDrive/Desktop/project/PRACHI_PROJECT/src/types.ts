export type LanguageCode = 'en' | 'kn' | 'hi';

export type OccupationKey =
  | 'construction'
  | 'vendor'
  | 'daily-wage'
  | 'agriculture'
  | 'domestic'
  | 'self-employed'
  | 'government-employee';

export type SchemeCategory = 'pension' | 'insurance';

export type AppView = 'portal' | 'scheme-detail' | 'dashboard';

export interface SchemeBenefit {
  title: string;
  description: string;
}

export interface SchemeContributionRow {
  label: string;
  minAge?: number;
  maxAge?: number;
  userAmount: string;
  govtShare: string;
  totalOrOutcome: string;
}

export interface SchemeStep {
  title: string;
  description: string;
}

export interface WelfareScheme {
  id: string;
  code: string;
  name: string;
  fullName: string;
  ministry: string;
  category: SchemeCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  benefit: string;
  benefitLabel: string;
  contribution: string;
  ageRange: string;
  incomeLimitLabel: string;
  minAge: number;
  maxAge: number;
  maxIncome: number;
  occupations: OccupationKey[];
  benefitsList: SchemeBenefit[];
  extraRuleText: string;
  tableTitle: string;
  tableSubtitle: string;
  tableHeaders: [string, string, string, string];
  contributionTable: SchemeContributionRow[];
  docs: string[];
  steps: SchemeStep[];
  portalUrl: string;
}

export interface WorkerProfile {
  isSignedIn: boolean;
  name: string;
  mobile: string;
  age: number;
  occupation: OccupationKey;
  income: number;
  location: string;
  uan: string;
  bankAccount: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  detailTitle: string;
  profileTitle: string;
  description: string;
  checked: boolean;
}

export interface TrackingStep {
  label: string;
  status: 'done' | 'pending' | 'upcoming';
}

export interface TrackedApplication {
  referenceId: string;
  schemeId: string;
  schemeCode: string;
  schemeName: string;
  tagline: string;
  statusLabel: string;
  statusVariant: 'warning' | 'success';
  statusIcon: string;
  metrics: {
    label: string;
    value: string;
  }[];
  timeline?: TrackingStep[];
}
