import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = Number(process.env.PORT || 3001);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.join(__dirname, 'data', 'store.json');

app.use(express.json({ limit: '1mb' }));

type WorkerProfile = {
  isSignedIn: boolean;
  name: string;
  mobile: string;
  age: number;
  occupation: string;
  income: number;
  location: string;
  uan: string;
  bankAccount: string;
};

type DocumentItem = {
  id: string;
  title: string;
  detailTitle: string;
  profileTitle: string;
  description: string;
  checked: boolean;
};

type TrackedApplication = {
  referenceId: string;
  schemeId: string;
  schemeCode: string;
  schemeName: string;
  tagline: string;
  statusLabel: string;
  statusVariant: 'warning' | 'success';
  statusIcon: string;
  metrics: { label: string; value: string }[];
  timeline: { label: string; status: 'done' | 'pending' | 'upcoming' }[];
};

type Store = {
  profile: WorkerProfile;
  documents: DocumentItem[];
  applications: TrackedApplication[];
};

const seedProfile: WorkerProfile = {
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

const seedDocuments: DocumentItem[] = [
  { id: 'aadhaar', title: 'Aadhaar Card (Original + Mobile Link)', detailTitle: 'Aadhaar Card (with mobile number linked)', profileTitle: 'Aadhaar Card (Mobile Linked)', description: 'Required for e-KYC identity verification across all pension and insurance schemes.', checked: true },
  { id: 'bank', title: 'Savings Bank Account / Jan Dhan Passbook', detailTitle: 'Savings / Jan Dhan Bank Passbook (with IFSC)', profileTitle: 'Jan Dhan / Savings Bank Passbook', description: 'Account number and IFSC code for monthly auto-debit and direct benefit transfer.', checked: true },
  { id: 'mobile', title: 'Active Mobile Number', detailTitle: 'Active Mobile Phone for OTP Verification', profileTitle: 'e-Shram UAN Card', description: 'Receives one-time password (OTP) and SMS status updates on your application.', checked: true },
  { id: 'income', title: 'Occupation / Income Self-Declaration or e-Shram UAN', detailTitle: 'Income Self-Declaration (≤ ₹15,000/month)', profileTitle: 'Income Self-Declaration Form', description: 'Confirms unorganized-sector work status and monthly income under ₹15,000.', checked: false },
];

const seedApplications: TrackedApplication[] = [
  { referenceId: 'SYM-KA-2026-8841', schemeId: 'pm-sym', schemeCode: 'PM-SYM', schemeName: 'PM Shram Yogi Maandhan (PM-SYM)', tagline: 'Guaranteed ₹3,000/month pension after age 60', statusLabel: 'Bank Verification', statusVariant: 'warning', statusIcon: 'schedule', metrics: [{ label: 'Monthly Pension', value: '₹3,000 / mo' }, { label: 'Your Contribution', value: '₹110 / mo' }, { label: 'Submitted On', value: '10 Dec 2026' }], timeline: [{ label: '1. Aadhaar e-KYC & e-Shram UAN verified', status: 'done' }, { label: '2. Bank auto-debit mandate confirmation in progress', status: 'pending' }, { label: '3. Shram Yogi Pension Card issued via SMS', status: 'upcoming' }] },
  { referenceId: 'SB-KA-2026-4410', schemeId: 'pmsby', schemeCode: 'PMSBY', schemeName: 'PM Suraksha Bima Yojana (PMSBY)', tagline: 'Accidental death and disability cover', statusLabel: 'Active Cover', statusVariant: 'success', statusIcon: 'check_circle', metrics: [{ label: 'Coverage', value: '₹2,00,000' }, { label: 'Annual Fee', value: '₹20 / year' }, { label: 'Next Renewal', value: '31 May 2027' }], timeline: [{ label: '1. Bank consent form verified', status: 'done' }, { label: '2. ₹20 annual premium auto-debited', status: 'done' }, { label: '3. Active insurance certificate issued', status: 'done' }] },
  { referenceId: '3148-9022-4517', schemeId: 'e-shram', schemeCode: 'UAN 3148-9022-4517', schemeName: 'e-Shram National Worker Card', tagline: 'Universal worker ID with free accidental cover', statusLabel: 'Active ID', statusVariant: 'success', statusIcon: 'check_circle', metrics: [{ label: 'Accident Cover', value: '₹2,00,000' }, { label: 'Registration Fee', value: '₹0 (Free)' }, { label: 'Card Status', value: 'Verified' }], timeline: [{ label: '1. Aadhaar OTP verification completed', status: 'done' }, { label: '2. Occupation & bank IFSC linked', status: 'done' }, { label: '3. 12-digit UAN card issued', status: 'done' }] },
];

const seedSchemes = [
  { id: 'pm-sym', code: 'PM-SYM', name: 'PM Shram Yogi Maandhan', minAge: 18, maxAge: 40, maxIncome: 15000, occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed'] },
  { id: 'pmsby', code: 'PMSBY', name: 'PM Suraksha Bima Yojana', minAge: 18, maxAge: 70, maxIncome: 999999, occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed', 'government-employee'] },
  { id: 'pmjjby', code: 'PMJJBY', name: 'PM Jeevan Jyoti Bima Yojana', minAge: 18, maxAge: 50, maxIncome: 999999, occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed', 'government-employee'] },
  { id: 'apy', code: 'APY', name: 'Atal Pension Yojana', minAge: 18, maxAge: 40, maxIncome: 999999, occupations: ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed', 'government-employee'] },
];

function readStore(): Store {
  try {
    if (fs.existsSync(dataFile)) return JSON.parse(fs.readFileSync(dataFile, 'utf8')) as Store;
  } catch (error) {
    console.error('Failed to read store:', error);
  }
  return { profile: { ...seedProfile }, documents: seedDocuments.map((d) => ({ ...d })), applications: seedApplications.map((a) => ({ ...a, metrics: [...a.metrics], timeline: [...a.timeline] })) };
}

function writeStore(store: Store): void {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(store, null, 2));
}

let store = readStore();

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/bootstrap', (_req, res) => res.json(store));
app.get('/api/schemes', (_req, res) => res.json(seedSchemes));

app.post('/api/auth/login', (req, res) => {
  const name = String(req.body.name || '').trim();
  const mobile = String(req.body.mobile || '').trim();
  if (!name || !/^\+91\s\d{5}\s\d{5}$/.test(mobile)) {
    res.status(400).json({ error: 'Name and a valid Indian mobile number are required.' });
    return;
  }
  store.profile = { ...store.profile, name, mobile, isSignedIn: true, location: store.profile.location === 'Karnataka' ? 'Bengaluru, Karnataka' : store.profile.location };
  writeStore(store);
  res.json(store.profile);
});

app.post('/api/auth/logout', (_req, res) => {
  store.profile = { ...store.profile, isSignedIn: false };
  writeStore(store);
  res.json(store.profile);
});

app.put('/api/profile', (req, res) => {
  const updates = req.body as Partial<WorkerProfile>;
  if (updates.age !== undefined && (!Number.isInteger(updates.age) || updates.age < 16 || updates.age > 100)) {
    res.status(400).json({ error: 'Age must be a whole number between 16 and 100.' }); return;
  }
  if (updates.income !== undefined && (!Number.isFinite(updates.income) || updates.income < 0)) {
    res.status(400).json({ error: 'Monthly income must be zero or more.' }); return;
  }
  const allowedOccupations = ['construction', 'vendor', 'daily-wage', 'agriculture', 'domestic', 'self-employed', 'government-employee'];
  if (updates.occupation !== undefined && !allowedOccupations.includes(updates.occupation)) {
    res.status(400).json({ error: 'Select a valid occupation.' }); return;
  }
  store.profile = { ...store.profile, ...updates, isSignedIn: store.profile.isSignedIn };
  writeStore(store);
  res.json(store.profile);
});

app.put('/api/documents/:id', (req, res) => {
  const document = store.documents.find((item) => item.id === req.params.id);
  if (!document) {
    res.status(404).json({ error: 'Document not found.' });
    return;
  }
  if (typeof req.body.checked !== 'boolean') {
    res.status(400).json({ error: 'checked must be a boolean.' });
    return;
  }
  document.checked = req.body.checked;
  writeStore(store);
  res.json(document);
});

app.get('/api/applications/track/:reference', (req, res) => {
  const reference = decodeURIComponent(String(req.params.reference || '')).trim().toUpperCase();
  if (!reference) { res.status(400).json({ error: 'Enter an application reference number.' }); return; }
  const match = store.applications.find((item) =>
    item.referenceId.toUpperCase() === reference ||
    item.schemeCode.toUpperCase() === reference
  );
  if (!match) { res.status(404).json({ error: 'No application was found for that reference number.' }); return; }
  res.json(match);
});

app.post('/api/applications/:schemeId', (req, res) => {
  const schemeId = req.params.schemeId;
  const scheme = seedSchemes.find((item) => item.id === schemeId);
  if (!scheme) {
    res.status(404).json({ error: 'Scheme not found.' });
    return;
  }
  if (store.applications.some((item) => item.schemeId === schemeId)) {
    res.json(store.applications.find((item) => item.schemeId === schemeId));
    return;
  }
  const application: TrackedApplication = {
    referenceId: `${scheme.code}-KA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    schemeId,
    schemeCode: scheme.code,
    schemeName: scheme.name,
    tagline: 'Application submitted successfully',
    statusLabel: 'Submitted',
    statusVariant: 'warning',
    statusIcon: 'schedule',
    metrics: [{ label: 'Scheme', value: scheme.name }, { label: 'Applicant', value: store.profile.name }, { label: 'Status', value: 'Under review' }],
    timeline: [{ label: '1. Application submitted', status: 'done' }, { label: '2. Document verification in progress', status: 'pending' }, { label: '3. Final decision', status: 'upcoming' }],
  };
  store.applications.push(application);
  writeStore(store);
  res.status(201).json(application);
});

app.get('/api/eligibility', (_req, res) => {
  const eligible = seedSchemes.filter((scheme) =>
    store.profile.age >= scheme.minAge &&
    store.profile.age <= scheme.maxAge &&
    store.profile.income <= scheme.maxIncome &&
    scheme.occupations.includes(store.profile.occupation)
  );
  res.json({ eligible, count: eligible.length });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({ error: 'Internal server error.' });
});

const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => res.sendFile(path.join(distDir, 'index.html')));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(port, '0.0.0.0', () => console.log(`API server listening on http://localhost:${port}`));
}

export { app };
