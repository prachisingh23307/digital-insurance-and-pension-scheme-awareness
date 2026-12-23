import React, { useMemo, useState } from 'react';
import {
  getPmSymContributionForAge,
  OCCUPATION_LABELS,
} from '../data/schemes';
import { TRANSLATIONS } from '../data/translations';
import {
  DocumentItem,
  LanguageCode,
  WelfareScheme,
  WorkerProfile,
} from '../types';

interface SchemeDetailViewProps {
  scheme: WelfareScheme;
  language: LanguageCode;
  profile: WorkerProfile;
  documents: DocumentItem[];
  onToggleDocument: (docId: string) => void;
  onBackToSchemes: () => void;
  onTrackApplication: () => void;
}

export const SchemeDetailView: React.FC<SchemeDetailViewProps> = ({
  scheme,
  language,
  profile,
  documents,
  onToggleDocument,
  onBackToSchemes,
  onTrackApplication,
}) => {
  const t = TRANSLATIONS[language];

  // For non-PM-SYM schemes with scheme-specific doc labels, allow local toggling while keeping PM-SYM synced with global docs
  const isCoreSynced = scheme.id === 'pm-sym';
  const [localCheckedMap, setLocalCheckedMap] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: false,
  });

  const occMatched = scheme.occupations.includes(profile.occupation);
  const ageMatched = profile.age >= scheme.minAge && profile.age <= scheme.maxAge;
  const incomeMatched = profile.income <= scheme.maxIncome;
  const allMatched = occMatched && ageMatched && incomeMatched;

  const userContributionDisplay = useMemo(() => {
    if (scheme.id === 'pm-sym') {
      const amount = ageMatched
        ? getPmSymContributionForAge(profile.age)
        : 120;
      return `₹${amount} / mo`;
    }
    return scheme.contribution;
  }, [scheme, ageMatched, profile.age]);

  const docsReadyCount = isCoreSynced
    ? documents.filter((d) => d.checked).length
    : Object.values(localCheckedMap).filter(Boolean).length;

  const totalDocsCount = isCoreSynced ? documents.length : scheme.docs.length;

  const criteriaRows = [
    {
      text: `Unorganized-sector worker (Your occupation: ${OCCUPATION_LABELS[profile.occupation]})`,
      matched: occMatched,
      badgeText: occMatched ? 'Matched' : 'Not Eligible',
    },
    {
      text: `Entry age between ${scheme.minAge} and ${scheme.maxAge} years (Your age: ${profile.age})`,
      matched: ageMatched,
      badgeText: ageMatched ? 'Matched' : 'Outside Age',
    },
    {
      text:
        scheme.maxIncome < 999999
          ? `Monthly income ₹${scheme.maxIncome.toLocaleString('en-IN')} or below (Your income: ₹${profile.income.toLocaleString('en-IN')})`
          : `No upper income cap for unorganized workers (Your income: ₹${profile.income.toLocaleString('en-IN')})`,
      matched: incomeMatched,
      badgeText: incomeMatched ? 'Matched' : 'Over Limit',
    },
    {
      text: scheme.extraRuleText,
      matched: true,
      badgeText: 'Eligible',
    },
  ];

  const matchedCount = criteriaRows.filter((r) => r.matched).length;

  return (
    <div className="mx-auto max-w-7xl px-gutter-lg py-gutter-xl flex flex-col gap-8">
      {/* Contextual Back Link & Scheme Header */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToSchemes}
            className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>{t.backToSchemes}</span>
          </button>

          <span className="font-mono text-mono-md text-light-on-surface-variant">
            {scheme.ministry}
          </span>
        </div>

        <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 md:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-mono-md text-light-primary">
                  {scheme.code}
                </span>
                <span className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1 font-label text-label-sm text-light-on-surface">
                  {scheme.categoryLabel}
                </span>
                <span
                  role="status"
                  className={
                    allMatched
                      ? 'inline-flex items-center gap-1.5 rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container'
                      : 'inline-flex items-center gap-1.5 rounded-full bg-warning-container px-3 py-1 font-label text-label-sm text-on-warning-container'
                  }
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {allMatched ? 'check_circle' : 'info'}
                  </span>
                  <span>
                    {allMatched ? 'Eligible for Your Profile' : 'Review Profile Criteria'}
                  </span>
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                {scheme.fullName}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {scheme.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={scheme.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  open_in_new
                </span>
                <span className="whitespace-nowrap">Apply on Official Portal</span>
              </a>
              <button
                type="button"
                onClick={onTrackApplication}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-6 py-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low cursor-pointer"
              >
                <span className="whitespace-nowrap">Track Existing Application</span>
              </button>
            </div>
          </div>

          {/* 4 Key Attributes */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-light-outline-variant pt-6">
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                {scheme.benefitLabel}
              </dt>
              <dd className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                {scheme.benefit}
              </dd>
            </div>
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                {scheme.id === 'pm-sym'
                  ? `Your Contribution (Age ${profile.age})`
                  : 'Contribution / Fee'}
              </dt>
              <dd className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
                {userContributionDisplay}
              </dd>
            </div>
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Entry Age Window
              </dt>
              <dd className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                {scheme.ageRange.replace('yrs', 'years')}
              </dd>
            </div>
            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Income Eligibility
              </dt>
              <dd className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                {scheme.incomeLimitLabel}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      {/* 2-Column Detail Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Benefits, Eligibility Rules & Contribution Table */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Key Benefits */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-headline-md text-light-on-surface">
              Key Benefits &amp; Family Protection
            </h2>
            <ul className="flex flex-col gap-3">
              {scheme.benefitsList.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-success text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">
                      {benefit.title}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Eligibility Criteria Matched Against Profile */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-title text-headline-md text-light-on-surface">
                Eligibility Criteria
              </h2>
              <span
                className={`font-label text-label-sm ${
                  allMatched ? 'text-success' : 'text-warning'
                }`}
              >
                {matchedCount} of {criteriaRows.length} Criteria Matched
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {criteriaRows.map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 rounded border border-light-outline-variant bg-light-surface p-3.5"
                >
                  <span className="font-body text-body-md text-light-on-surface">
                    {row.text}
                  </span>
                  <span
                    className={
                      row.matched
                        ? 'font-label text-label-sm text-on-success-container bg-success-container rounded-full px-3 py-1 shrink-0'
                        : 'font-label text-label-sm text-on-warning-container bg-warning-container rounded-full px-3 py-1 shrink-0'
                    }
                  >
                    {row.badgeText}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Monthly Contribution / Breakdown Table */}
          <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div>
              <h2 className="font-title text-headline-md text-light-on-surface">
                {scheme.tableTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {scheme.tableSubtitle}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                    <th className="py-3 pr-4">{scheme.tableHeaders[0]}</th>
                    <th className="py-3 px-4">{scheme.tableHeaders[1]}</th>
                    <th className="py-3 px-4">{scheme.tableHeaders[2]}</th>
                    <th className="py-3 pl-4">{scheme.tableHeaders[3]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md tabular-nums">
                  {scheme.contributionTable.map((row, idx) => {
                    const isUserRow =
                      row.minAge !== undefined &&
                      row.maxAge !== undefined &&
                      profile.age >= row.minAge &&
                      profile.age <= row.maxAge;
                    return (
                      <tr
                        key={idx}
                        className={isUserRow ? 'bg-light-secondary-container/40' : undefined}
                      >
                        <td
                          className={`py-3 pr-4 ${
                            isUserRow ? 'font-title text-title-md text-light-primary' : ''
                          }`}
                        >
                          {row.label}
                          {isUserRow ? ' (You)' : ''}
                        </td>
                        <td
                          className={`py-3 px-4 ${
                            isUserRow ? 'font-title text-title-md text-light-primary' : ''
                          }`}
                        >
                          {row.userAmount}
                        </td>
                        <td
                          className={`py-3 px-4 ${
                            isUserRow ? 'font-title text-title-md text-light-primary' : ''
                          }`}
                        >
                          {row.govtShare}
                        </td>
                        <td
                          className={`py-3 pl-4 font-title text-title-md ${
                            isUserRow ? 'text-light-primary' : ''
                          }`}
                        >
                          {row.totalOrOutcome}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column: Required Documents & Step-by-Step Enrolment */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          {/* Document Checklist */}
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Required Documents
              </h2>
              <span className="inline-flex items-center rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container tabular-nums">
                {docsReadyCount} of {totalDocsCount} Ready
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Carry original copies when visiting a Common Service Centre (CSC).
            </p>

            <div className="flex flex-col gap-2.5">
              {isCoreSynced
                ? documents.map((doc) => (
                    <label
                      key={doc.id}
                      className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface p-3.5 cursor-pointer hover:border-light-primary transition-colors duration-state-change"
                    >
                      <input
                        type="checkbox"
                        checked={doc.checked}
                        onChange={() => onToggleDocument(doc.id)}
                        className="h-5 w-5 rounded border-light-outline text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        {doc.detailTitle}
                      </span>
                    </label>
                  ))
                : scheme.docs.map((docLabel, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface p-3.5 cursor-pointer hover:border-light-primary transition-colors duration-state-change"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(localCheckedMap[idx])}
                        onChange={() =>
                          setLocalCheckedMap((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }))
                        }
                        className="h-5 w-5 rounded border-light-outline text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        {docLabel}
                      </span>
                    </label>
                  ))}
            </div>
          </div>

          {/* Step-by-Step Enrolment Guide */}
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-5">
            <h2 className="font-title text-title-lg text-light-on-surface">
              How to Enrol Step-by-Step
            </h2>
            <ol className="flex flex-col gap-4">
              {scheme.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-light-on-surface">
                      {step.title}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {step.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4 flex items-start gap-3">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                aria-hidden="true"
              >
                support_agent
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Questions about {scheme.code}? Call the toll-free helpline at{' '}
                <strong className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  14434
                </strong>{' '}
                (Monday–Saturday, 8 AM–8 PM).
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
