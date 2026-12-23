# Government Scheme & Pension Assistant Portal

A full-stack React + TypeScript + Express application for exploring Indian worker welfare schemes, checking eligibility, managing a worker profile and document checklist, and tracking applications.

> **Important:** This is an informational demo, not a government portal. Eligibility and pension rules can change and must be confirmed with the relevant department, bank, official scheme portal or employer pension office. The app does not submit applications to government systems.

## What's included

- Editable age, occupation, monthly income and location, saved to the Express backend.
- Occupation-based scheme recommendations and age/income eligibility checks.
- Dedicated guidance for Central/State Government and PSU employees.
- PM-SYM is not recommended to regular government employees; it is intended for eligible unorganised workers.
- APY is shown only where the profile matches the configured age and occupation rules; the current non-income-tax-payer restriction must also be checked by the applicant.
- Application tracking by exact application reference or scheme code.
- Application creation from scheme detail pages and dashboard.
- Document checklist, profile dashboard, language selector (English, Kannada and Hindi).
- Persistent local JSON storage in `data/store.json`.

## Government employee pension guidance

Select **Government Employee (Central / State / PSU)** in the occupation field to display the service-pension guidance. Regular government employees may be covered by NPS, UPS (where adopted and applicable), or a relevant state/legacy pension arrangement depending on employer, appointment date and service rules. This application does not decide which arrangement applies. Verify with the department's DDO/HR or pension office.

PM-SYM is for eligible unorganised workers, so government employee occupation is intentionally excluded from its recommendation. APY eligibility includes a non-income-tax-payer condition; do not rely on the app's occupation match alone to establish eligibility.

## Requirements

- Node.js 20 or later (Node.js 22 LTS recommended)
- npm 10 or later

## Install and run

```bash
npm install
npm run dev:full
```

The Vite frontend normally runs at `http://localhost:3000` and proxies `/api` requests to the Express server at `http://localhost:3001`. If preferred, run `npm run server` and `npm run dev` in two separate terminals.

For a production build and server:

```bash
npm run build
npm start
```

Open `http://localhost:3001`.

## Main project structure

```text
PRACHI_PROJECT/
├── data/
│   └── store.json              # Local persistent demo data
├── src/
│   ├── components/             # Portal, profile, scheme and modal UI
│   ├── data/                   # Scheme catalogue and translations
│   ├── services/api.ts         # Frontend API client
│   ├── types.ts                # Shared TypeScript types
│   ├── App.tsx
│   └── main.tsx
├── server.ts                   # Express API
├── package.json
└── README.md
```

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Server health |
| GET | `/api/bootstrap` | Load profile, documents and applications |
| GET | `/api/schemes` | Scheme catalogue |
| PUT | `/api/profile` | Save profile changes |
| PUT | `/api/documents/:id` | Save checklist status |
| GET | `/api/applications/track/:reference` | Find an application by exact reference or scheme code |
| POST | `/api/applications/:schemeId` | Create or retrieve a tracked application |
| POST | `/api/auth/login` | Demo login |
| POST | `/api/auth/logout` | Demo logout |

## Data and reset

The backend writes demo state to `data/store.json`. Back up this file before resetting. To restore the original sample data, stop the server and replace `data/store.json` with the starter JSON supplied with the project (or remove it so the server seeds its defaults).

## Notes

- Demo login and application tracking use local sample data; they do not verify identity or application status with a government database.
- The app stores profile information locally in a JSON file. Do not use real Aadhaar numbers, bank details or other sensitive personal data in this demo.
- Scheme descriptions and eligibility configuration are illustrative and should be checked against official sources before real-world use.
