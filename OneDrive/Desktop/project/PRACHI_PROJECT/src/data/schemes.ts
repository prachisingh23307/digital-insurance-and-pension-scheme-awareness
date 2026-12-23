import {
  DocumentItem,
  OccupationKey,
  TrackedApplication,
  WelfareScheme,
  WorkerProfile,
} from '../types';

export const OCCUPATION_LABELS: Record<OccupationKey, string> = {
  construction: 'Construction Worker',
  vendor: 'Street Vendor',
  'daily-wage': 'Daily-Wage Labourer',
  agriculture: 'Agricultural Worker',
  domestic: 'Domestic Worker',
  'self-employed': 'Self-Employed Individual',
  'government-employee': 'Government Employee (Central / State / PSU)',
};

export const HERO_ILLUSTRATION_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDOP9070vEPhqDhRK-4M6RA8XTGot5C0ZZfc1gxeVFfAiNgncWQ2tA6X2Lh4_rOT4_cqKrA6wMMElWm0vVnCoe05wdj5HacQ8OQwvi_Tr_gXhCNTqeirm5zUosld1ULuDSrZeha1RghEJekTAMYl1oiAuavQvmed8SMQs1DoadR9zxdkTjwqEX8E7AojQl8B3n29jSgPx9AdUyWQKDINKl8eCUDW1QN_28uHjtRkFo8k4OpaC57dPIbdEAPt3Qcjbr4YQ';

export const WORKER_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCBqPXfbjo5_KkEMlzaZOSOhUIsAERLipsqxuJPH6xAZU79tj4utraCy_DxtSsvJGmebGBuZBTAivbmS_AIvRoosHiqVcj7SXNPSafcfkxYhHZ2fRZJZFsk-adrEImAANdPC_D5k__dwDULpNwzSV3TPA6VUcLvVLaXLf-sAvUeWUyGXgZppSbbMVaHGZ7-jaFPA1Yp-tYXDfGnrHBmwTG69MvNetJD02zu_SYjF1D9WZAj-dm_';

export const INITIAL_WORKER_PROFILE: WorkerProfile = {
  isSignedIn: false,
  name: 'Ramesh Kumar',
  mobile: '+91 98450 23190',
  age: 32,
  occupation: 'construction',
  income: 12000,
  location: 'Karnataka',
  uan: '3148-9022-4517',
  bankAccount: 'SBI •••• 4821',
};

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'aadhaar',
    title: 'Aadhaar Card (Original + Mobile Link)',
    detailTitle: 'Aadhaar Card (with mobile number linked)',
    profileTitle: 'Aadhaar Card (Mobile Linked)',
    description:
      'Required for e-KYC identity verification across all pension and insurance schemes.',
    checked: true,
  },
  {
    id: 'bank',
    title: 'Savings Bank Account / Jan Dhan Passbook',
    detailTitle: 'Savings / Jan Dhan Bank Passbook (with IFSC)',
    profileTitle: 'Jan Dhan / Savings Bank Passbook',
    description:
      'Account number and IFSC code for monthly auto-debit and direct benefit transfer.',
    checked: true,
  },
  {
    id: 'mobile',
    title: 'Active Mobile Number',
    detailTitle: 'Active Mobile Phone for OTP Verification',
    profileTitle: 'e-Shram UAN Card',
    description:
      'Receives one-time password (OTP) and SMS status updates on your application.',
    checked: true,
  },
  {
    id: 'income',
    title: 'Occupation / Income Self-Declaration or e-Shram UAN',
    detailTitle: 'Income Self-Declaration (≤ ₹15,000/month)',
    profileTitle: 'Income Self-Declaration Form',
    description:
      'Confirms unorganized-sector work status and monthly income under ₹15,000.',
    checked: false,
  },
];

export const INITIAL_APPLICATIONS: TrackedApplication[] = [
  {
    referenceId: 'SYM-KA-2026-8841',
    schemeId: 'pm-sym',
    schemeCode: 'PM-SYM',
    schemeName: 'PM Shram Yogi Maandhan (PM-SYM)',
    tagline: 'Guaranteed ₹3,000/month pension after age 60',
    statusLabel: 'Bank Verification',
    statusVariant: 'warning',
    statusIcon: 'schedule',
    metrics: [
      { label: 'Monthly Pension', value: '₹3,000 / mo' },
      { label: 'Your Contribution', value: '₹110 / mo' },
      { label: 'Submitted On', value: '10 Dec 2026' },
    ],
    timeline: [
      { label: '1. Aadhaar e-KYC & e-Shram UAN verified', status: 'done' },
      { label: '2. Bank auto-debit mandate confirmation in progress', status: 'pending' },
      { label: '3. Shram Yogi Pension Card issued via SMS', status: 'upcoming' },
    ],
  },
  {
    referenceId: 'SB-KA-2026-4410',
    schemeId: 'pmsby',
    schemeCode: 'PMSBY',
    schemeName: 'PM Suraksha Bima Yojana (PMSBY)',
    tagline: 'Accidental death and disability cover',
    statusLabel: 'Active Cover',
    statusVariant: 'success',
    statusIcon: 'check_circle',
    metrics: [
      { label: 'Coverage', value: '₹2,00,000' },
      { label: 'Annual Fee', value: '₹20 / year' },
      { label: 'Next Renewal', value: '31 May 2027' },
    ],
    timeline: [
      { label: '1. Bank consent form verified', status: 'done' },
      { label: '2. ₹20 annual premium auto-debited', status: 'done' },
      { label: '3. Active insurance certificate issued', status: 'done' },
    ],
  },
  {
    referenceId: '3148-9022-4517',
    schemeId: 'e-shram',
    schemeCode: 'UAN 3148-9022-4517',
    schemeName: 'e-Shram National Worker Card',
    tagline: 'Universal worker ID with free accidental cover',
    statusLabel: 'Active ID',
    statusVariant: 'success',
    statusIcon: 'check_circle',
    metrics: [
      { label: 'Accident Cover', value: '₹2,00,000' },
      { label: 'Registration Fee', value: '₹0 (Free)' },
      { label: 'Card Status', value: 'Verified' },
    ],
    timeline: [
      { label: '1. Aadhaar OTP verification completed', status: 'done' },
      { label: '2. Occupation & bank IFSC linked', status: 'done' },
      { label: '3. 12-digit UAN card issued', status: 'done' },
    ],
  },
];

export function getPmSymContributionForAge(age: number): number {
  const table: Record<number, number> = {
    18: 55, 19: 58, 20: 61, 21: 64, 22: 68, 23: 72, 24: 76, 25: 80,
    26: 85, 27: 90, 28: 95, 29: 100, 30: 105, 31: 110, 32: 120, 33: 130,
    34: 140, 35: 150, 36: 160, 37: 170, 38: 180, 39: 190, 40: 200,
  };
  if (age <= 18) return 55;
  if (age >= 40) return 200;
  return table[age] ?? 120;
}

export const SCHEMES: WelfareScheme[] = [
  {
    id: 'pm-sym',
    code: 'PM-SYM',
    name: 'PM Shram Yogi Maandhan',
    fullName: 'Pradhan Mantri Shram Yogi Maandhan (PM-SYM)',
    ministry: 'Ministry of Labour & Employment',
    category: 'pension',
    categoryLabel: 'Old-Age Pension',
    tagline: 'Guaranteed ₹3,000/month pension after age 60',
    description:
      'A guaranteed government pension scheme for unorganized-sector workers. Contribute a small monthly amount during your working years and receive ₹3,000 every month after age 60.',
    benefit: '₹3,000 / mo',
    benefitLabel: 'Assured Monthly Pension',
    contribution: '₹55–₹200 / mo',
    ageRange: '18–40 yrs',
    incomeLimitLabel: 'Up to ₹15,000',
    minAge: 18,
    maxAge: 40,
    maxIncome: 15000,
    occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed'],
    benefitsList: [
      {
        title: 'Guaranteed ₹3,000 Monthly Pension',
        description:
          'Deposited directly into your savings bank account every month starting at age 60.',
      },
      {
        title: 'Equal 1:1 Government Match',
        description:
          'The Central Government matches your monthly contribution rupee-for-rupee into your pension account.',
      },
      {
        title: '50% Family Pension for Spouse',
        description:
          'If the worker passes away while receiving pension, their spouse receives ₹1,500 per month for life.',
      },
    ],
    extraRuleText: 'Not enrolled in EPFO, ESIC, or NPS, and not an income tax payer',
    tableTitle: 'Monthly Contribution by Entry Age',
    tableSubtitle: 'Your monthly amount stays fixed from the day you join until age 60.',
    tableHeaders: ['Entry Age', 'Your Contribution', 'Govt. Match', 'Total Monthly Deposit'],
    contributionTable: [
      { label: '18 years', minAge: 18, maxAge: 21, userAmount: '₹55', govtShare: '₹55', totalOrOutcome: '₹110' },
      { label: '25 years', minAge: 22, maxAge: 28, userAmount: '₹80', govtShare: '₹80', totalOrOutcome: '₹160' },
      { label: '32 years', minAge: 29, maxAge: 35, userAmount: '₹120', govtShare: '₹120', totalOrOutcome: '₹240' },
      { label: '40 years', minAge: 36, maxAge: 40, userAmount: '₹200', govtShare: '₹200', totalOrOutcome: '₹400' },
    ],
    docs: [
      'Aadhaar Card (with mobile number linked)',
      'Savings / Jan Dhan Bank Passbook (with IFSC)',
      'Active Mobile Phone for OTP Verification',
      'Income Self-Declaration (≤ ₹15,000/month)',
    ],
    steps: [
      {
        title: 'Visit CSC or maandhan.in',
        description:
          'Go to your nearest Common Service Centre or open the official portal on your phone.',
      },
      {
        title: 'Complete Aadhaar e-KYC',
        description: 'Verify your identity using OTP or fingerprint at the CSC desk.',
      },
      {
        title: 'Authorize Bank Auto-Debit',
        description:
          'Pay your first monthly contribution and download your Shram Yogi Pension Card immediately.',
      },
    ],
    portalUrl: 'https://maandhan.in',
  },
  {
    id: 'pmsby',
    code: 'PMSBY',
    name: 'PM Suraksha Bima Yojana',
    fullName: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
    ministry: 'Ministry of Finance',
    category: 'insurance',
    categoryLabel: 'Accidental Insurance',
    tagline: 'Accidental death and disability insurance cover',
    description:
      'Affordable personal accident insurance providing ₹2,00,000 financial protection against accidental death or permanent total disability for just ₹20 per year.',
    benefit: '₹2,00,000',
    benefitLabel: 'Accidental Cover',
    contribution: '₹20 / year',
    ageRange: '18–70 yrs',
    incomeLimitLabel: 'No Income Cap',
    minAge: 18,
    maxAge: 70,
    maxIncome: 999999,
    occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed'],
    benefitsList: [
      {
        title: '₹2,00,000 Accidental Death Cover',
        description:
          'Full lump-sum payout to your nominated family member in case of accidental death.',
      },
      {
        title: 'Disability Protection Included',
        description:
          '₹2,00,000 for total permanent disability and ₹1,00,000 for partial permanent disability.',
      },
      {
        title: 'Lowest Annual Premium (₹20/year)',
        description:
          'Automatically renewed each year on June 1 directly from your linked savings bank account.',
      },
    ],
    extraRuleText: 'Active savings bank or post office account with auto-debit consent',
    tableTitle: 'Coverage & Premium Breakdown',
    tableSubtitle: 'Fixed ₹20/year premium regardless of age between 18 and 70 years.',
    tableHeaders: ['Incident Type', 'Annual Fee', 'Waiting Period', 'Claim Payout'],
    contributionTable: [
      { label: 'Accidental Death', minAge: 18, maxAge: 70, userAmount: '₹20 / yr', govtShare: 'None', totalOrOutcome: '₹2,00,000' },
      { label: 'Total Permanent Disability', userAmount: '₹20 / yr', govtShare: 'None', totalOrOutcome: '₹2,00,000' },
      { label: 'Partial Permanent Disability', userAmount: '₹20 / yr', govtShare: 'None', totalOrOutcome: '₹1,00,000' },
    ],
    docs: [
      'Aadhaar Card linked to Bank Account',
      'Active Savings / Jan Dhan Passbook',
      'Nominee Full Name & Relationship',
      'Signed Auto-Debit Consent Form',
    ],
    steps: [
      {
        title: 'Visit Your Bank or Jansuraksha',
        description:
          'Walk into your bank branch, CSC kiosk, or open jansuraksha.gov.in.',
      },
      {
        title: 'Submit One-Page Consent Form',
        description:
          'Authorize the ₹20 annual auto-debit and fill in your nominee details.',
      },
      {
        title: 'Receive Instant Certificate',
        description: 'Collect your acknowledgement slip and SMS confirmation from the bank.',
      },
    ],
    portalUrl: 'https://jansuraksha.gov.in',
  },
  {
    id: 'pmjjby',
    code: 'PMJJBY',
    name: 'PM Jeevan Jyoti Bima Yojana',
    fullName: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
    ministry: 'Ministry of Finance',
    category: 'insurance',
    categoryLabel: 'Life Insurance',
    tagline: 'Annual renewable life insurance for your family',
    description:
      'One-year term life insurance cover offering ₹2,00,000 protection to your family in case of death due to any reason, renewable annually via bank auto-debit.',
    benefit: '₹2,00,000',
    benefitLabel: 'Life Cover Amount',
    contribution: '₹436 / year',
    ageRange: '18–50 yrs',
    incomeLimitLabel: 'No Income Cap',
    minAge: 18,
    maxAge: 50,
    maxIncome: 999999,
    occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed'],
    benefitsList: [
      {
        title: '₹2,00,000 Term Life Coverage',
        description:
          'Covers death due to natural causes, illness, or accident—protecting your family income.',
      },
      {
        title: 'No Medical Examination Required',
        description:
          'Simple self-declaration of good health at enrolment; no clinical tests needed.',
      },
      {
        title: 'Pro-Rata Joining Premium',
        description:
          'If joining mid-year, you only pay for the remaining quarters until May 31.',
      },
    ],
    extraRuleText: 'Savings bank account holder aged 18–50 with Aadhaar as primary KYC',
    tableTitle: 'Quarterly Enrolment Premium Schedule',
    tableSubtitle: 'Coverage period runs from June 1 to May 31 every year.',
    tableHeaders: ['Joining Quarter', 'Pro-Rata Premium', 'Tax / GST', 'Life Cover'],
    contributionTable: [
      { label: 'Jun – Aug (Full Year)', minAge: 18, maxAge: 50, userAmount: '₹436', govtShare: 'Exempt', totalOrOutcome: '₹2,00,000' },
      { label: 'Sep – Nov', userAmount: '₹342', govtShare: 'Exempt', totalOrOutcome: '₹2,00,000' },
      { label: 'Dec – Feb', userAmount: '₹228', govtShare: 'Exempt', totalOrOutcome: '₹2,00,000' },
      { label: 'Mar – May', userAmount: '₹114', govtShare: 'Exempt', totalOrOutcome: '₹2,00,000' },
    ],
    docs: [
      'Aadhaar Card (Primary KYC)',
      'Savings Bank Passbook with Sufficient Balance',
      'Nominee Name, Age & Relationship',
      'Self-Declaration of Good Health',
    ],
    steps: [
      {
        title: 'Visit Bank Branch or CSC',
        description: 'Carry your Aadhaar card and bank passbook to your nearest bank or CSC.',
      },
      {
        title: 'Authorize ₹436 Auto-Debit',
        description: 'Complete the consent form with nominee details and sign.',
      },
      {
        title: 'Save Policy Acknowledgement',
        description: 'Keep the policy receipt safely and inform your family nominee.',
      },
    ],
    portalUrl: 'https://jansuraksha.gov.in',
  },
  {
    id: 'e-shram',
    code: 'E-SHRAM',
    name: 'e-Shram National Worker Card',
    fullName: 'e-Shram National Database of Unorganised Workers (NDUW)',
    ministry: 'Ministry of Labour & Employment',
    category: 'insurance',
    categoryLabel: 'Worker ID & Cover',
    tagline: 'Universal worker ID with free ₹2L accident cover',
    description:
      'Free nationwide registration giving unorganized-sector workers a 12-digit Universal Account Number (UAN), ₹2,00,000 accident insurance under PMSBY, and priority welfare access.',
    benefit: '₹2,00,000',
    benefitLabel: 'Free Accident Cover',
    contribution: '₹0 (Free)',
    ageRange: '16–59 yrs',
    incomeLimitLabel: 'Non-Tax Payer',
    minAge: 16,
    maxAge: 59,
    maxIncome: 999999,
    occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed'],
    benefitsList: [
      {
        title: '12-Digit Permanent Universal Account Number (UAN)',
        description:
          'Recognized across all Indian states for migrant worker rations, housing, and relief transfers.',
      },
      {
        title: 'Zero Registration Cost',
        description:
          'Completely free registration on eshram.gov.in or at any Common Service Centre.',
      },
      {
        title: 'Integrated Social Security Gateway',
        description:
          'Links directly with PM-SYM pension and state labour welfare board benefits.',
      },
    ],
    extraRuleText: 'Not a member of EPFO/ESIC and not an income tax assessee',
    tableTitle: 'e-Shram Registration & Benefit Summary',
    tableSubtitle: 'Instant UAN generation upon Aadhaar OTP verification.',
    tableHeaders: ['Feature', 'Worker Fee', 'Govt. Subsidy', 'Benefit Value'],
    contributionTable: [
      { label: 'e-Shram UAN Card', minAge: 16, maxAge: 59, userAmount: '₹0', govtShare: '100% Free', totalOrOutcome: 'Lifetime ID' },
      { label: 'Accidental Death Cover', userAmount: '₹0 (Yr 1)', govtShare: 'Covered', totalOrOutcome: '₹2,00,000' },
      { label: 'Partial Disability Cover', userAmount: '₹0 (Yr 1)', govtShare: 'Covered', totalOrOutcome: '₹1,00,000' },
    ],
    docs: [
      'Aadhaar Card (Original)',
      'Aadhaar-linked Active Mobile Number',
      'Savings Bank Account Number & IFSC',
      'Primary Skill / Occupation Category',
    ],
    steps: [
      {
        title: 'Open eshram.gov.in',
        description: "Click 'Register on e-Shram' on your smartphone or visit a CSC.",
      },
      {
        title: 'Verify Aadhaar via OTP',
        description: 'Confirm your address, occupation skill code, and bank account details.',
      },
      {
        title: 'Download UAN Card',
        description: 'Save or print your 12-digit Universal Account Number card immediately.',
      },
    ],
    portalUrl: 'https://eshram.gov.in',
  },
  {
    id: 'apy',
    code: 'APY',
    name: 'Atal Pension Yojana',
    fullName: 'Atal Pension Yojana (APY)',
    ministry: 'Ministry of Finance · PFRDA',
    category: 'pension',
    categoryLabel: 'Flexible Pension',
    tagline: 'Flexible ₹1,000 to ₹5,000 monthly retirement pension',
    description:
      'Government-backed retirement pension scheme allowing you to choose a fixed monthly pension between ₹1,000 and ₹5,000 starting at age 60, with guaranteed spouse continuation.',
    benefit: '₹1k–₹5k / mo',
    benefitLabel: 'Monthly Pension Tier',
    contribution: 'From ₹42 / mo',
    ageRange: '18–40 yrs',
    incomeLimitLabel: 'Non-Tax Payer',
    minAge: 18,
    maxAge: 40,
    maxIncome: 999999,
    occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed', 'government-employee'],
    benefitsList: [
      {
        title: 'Choose Your Exact Pension Goal',
        description:
          'Select ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 monthly pension based on your budget.',
      },
      {
        title: '100% Spouse Pension & Nominee Corpus Return',
        description:
          'Spouse continues receiving the same monthly pension after the subscriber; nominee receives the full corpus afterward.',
      },
      {
        title: 'Flexible Monthly, Quarterly, or Half-Yearly Debit',
        description:
          'Match contribution frequency to seasonal or daily-wage cash flow.',
      },
    ],
    extraRuleText: 'Indian citizen aged 18–40 with a savings bank account; not an income tax payer',
    tableTitle: 'Sample Monthly Contribution for ₹3,000 / ₹5,000 Pension',
    tableSubtitle: 'Illustrative monthly deposits for joining at different entry ages.',
    tableHeaders: ['Entry Age', '₹1,000 Pension', '₹3,000 Pension', '₹5,000 Pension'],
    contributionTable: [
      { label: '18 years', minAge: 18, maxAge: 21, userAmount: '₹42 / mo', govtShare: '₹126 / mo', totalOrOutcome: '₹210 / mo' },
      { label: '25 years', minAge: 22, maxAge: 28, userAmount: '₹76 / mo', govtShare: '₹226 / mo', totalOrOutcome: '₹376 / mo' },
      { label: '32 years', minAge: 29, maxAge: 35, userAmount: '₹131 / mo', govtShare: '₹394 / mo', totalOrOutcome: '₹657 / mo' },
      { label: '40 years', minAge: 36, maxAge: 40, userAmount: '₹291 / mo', govtShare: '₹873 / mo', totalOrOutcome: '₹1,454 / mo' },
    ],
    docs: [
      'Aadhaar Card',
      'Active Savings Bank Account',
      'Mobile Number for PRAN SMS Alerts',
      'Nominee & Spouse Details',
    ],
    steps: [
      {
        title: 'Choose Pension Tier at Bank',
        description: 'Visit your bank branch or open internet banking and select APY enrolment.',
      },
      {
        title: 'Submit APY Form & Nominee',
        description: 'Select monthly auto-debit date and confirm nominee details.',
      },
      {
        title: 'Receive PRAN Number',
        description: 'Track your accumulated pension balance via the APY mobile app or passbook.',
      },
    ],
    portalUrl: 'https://npscra.nsdl.co.in',
  },
  {
    id: 'svanidhi',
    code: 'SVANIDHI',
    name: 'PM Street Vendor AtmaNirbhar Nidhi',
    fullName: 'PM Street Vendor’s AtmaNirbhar Nidhi (PM SVANidhi)',
    ministry: 'Ministry of Housing & Urban Affairs',
    category: 'insurance',
    categoryLabel: 'Micro-Credit & Cover',
    tagline: 'Collateral-free working capital loan with 7% subsidy',
    description:
      'Special micro-credit scheme helping street vendors and micro-entrepreneurs restart and grow their livelihood with collateral-free working capital loans from ₹10,000 up to ₹50,000.',
    benefit: '₹10k–₹50k',
    benefitLabel: 'Working Capital Loan',
    contribution: '7% Interest Subsidy',
    ageRange: '18–65 yrs',
    incomeLimitLabel: 'Urban / Peri-Urban',
    minAge: 18,
    maxAge: 65,
    maxIncome: 999999,
    occupations: ['vendor', 'self-employed'],
    benefitsList: [
      {
        title: 'Zero Collateral Required',
        description:
          'Progressive loans of ₹10,000 (1st), ₹20,000 (2nd), and ₹50,000 (3rd) upon timely repayment.',
      },
      {
        title: '7% Interest Subsidy Credited Quarterly',
        description:
          'Direct benefit transfer into your bank account when you make regular repayments.',
      },
      {
        title: 'Up to ₹1,200/Year Digital Cashback',
        description:
          'Earn monthly cashback rewards for accepting UPI and QR digital payments at your stall.',
      },
    ],
    extraRuleText: 'Street vendor holding Certificate of Vending or Letter of Recommendation from ULB',
    tableTitle: 'Three-Tranche Working Capital Progression',
    tableSubtitle: 'Unlock higher credit limits automatically after timely repayment.',
    tableHeaders: ['Loan Tranche', 'Repayment Term', 'Interest Subsidy', 'Loan Amount'],
    contributionTable: [
      { label: '1st Tranche', minAge: 18, maxAge: 65, userAmount: '12 months', govtShare: '7% p.a.', totalOrOutcome: '₹10,000' },
      { label: '2nd Tranche', userAmount: '18 months', govtShare: '7% p.a.', totalOrOutcome: '₹20,000' },
      { label: '3rd Tranche', userAmount: '36 months', govtShare: '7% p.a.', totalOrOutcome: '₹50,000' },
    ],
    docs: [
      'Aadhaar Card',
      'Vending Certificate / Letter of Recommendation (LoR) from ULB',
      'Active Savings Bank Account',
      'Mobile Number Linked to Aadhaar',
    ],
    steps: [
      {
        title: 'Apply on pmsvanidhi.mohua.gov.in',
        description: 'Submit your online application or visit your Urban Local Body / CSC.',
      },
      {
        title: 'Upload Vending Proof',
        description: 'Attach your Certificate of Vending or Town Vending Committee LoR.',
      },
      {
        title: 'Receive Funds in Bank',
        description: 'Loan amount is disbursed directly into your savings account.',
      },
    ],
    portalUrl: 'https://pmsvanidhi.mohua.gov.in',
  },
];
