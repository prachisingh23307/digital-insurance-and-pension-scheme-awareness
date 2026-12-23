import React, { useMemo, useState } from 'react';
import {
  OCCUPATION_LABELS,
  SCHEMES,
  WORKER_AVATAR_URL,
} from '../data/schemes';
import { DocumentItem, TrackedApplication, WorkerProfile } from '../types';

interface ProfileDashboardViewProps {
  profile: WorkerProfile;
  documents: DocumentItem[];
  applications: TrackedApplication[];
  onToggleDocument: (docId: string) => void;
  onOpenEditProfile: () => void;
  onCheckNewSchemes: () => void;
  onSelectScheme: (schemeId: string) => void;
  onSignOut: () => void;
}

export const ProfileDashboardView: React.FC<ProfileDashboardViewProps> = ({
  profile,
  documents,
  applications,
  onToggleDocument,
  onOpenEditProfile,
  onCheckNewSchemes,
  onSelectScheme,
  onSignOut,
}) => {
  const [avatarError, setAvatarError] = useState(false);

  const matchedCount = useMemo(() => {
    return SCHEMES.filter(
      (s) =>
        profile.age >= s.minAge &&
        profile.age <= s.maxAge &&
        profile.income <= s.maxIncome &&
        s.occupations.includes(profile.occupation)
    ).length;
  }, [profile]);

  const docsReadyCount = documents.filter((d) => d.checked).length;
  const pendingDocsCount = documents.length - docsReadyCount;

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="mx-auto max-w-7xl px-gutter-lg py-gutter-xl flex flex-col gap-8">
      {/* Profile Header Banner */}
      <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {!avatarError ? (
              <img
                src={WORKER_AVATAR_URL}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                alt={`Portrait of ${profile.name}`}
                className="h-20 w-20 shrink-0 rounded-full border border-light-outline-variant object-cover"
              />
            ) : (
              <div className="h-20 w-20 shrink-0 rounded-full border border-light-outline-variant bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-headline text-headline-md">
                {initials || 'WK'}
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  {profile.name}
                </h1>
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    verified
                  </span>
                  <span>e-Shram Verified</span>
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {OCCUPATION_LABELS[profile.occupation]} · {profile.location} · UAN{' '}
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {profile.uan}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCheckNewSchemes}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                fact_check
              </span>
              <span className="whitespace-nowrap">Check New Schemes</span>
            </button>

            <button
              type="button"
              onClick={onOpenEditProfile}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                edit
              </span>
              <span className="whitespace-nowrap">Edit Profile</span>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                logout
              </span>
              <span className="whitespace-nowrap">Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      {/* Glanceable Top Metrics */}
      <section
        aria-label="Account summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
      >
        <article className="flex h-full flex-col justify-between gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Eligible Schemes
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
            {matchedCount} Matched
          </p>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Based on age {profile.age} &amp; ₹{profile.income.toLocaleString('en-IN')} income
          </span>
        </article>

        <article className="flex h-full flex-col justify-between gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Active &amp; Pending
          </span>
          <p className="font-headline text-headline-md text-light-primary tabular-nums">
            {applications.length} Enrolled
          </p>
          <span className="font-body text-body-md text-light-on-surface-variant">
            2 active, 1 awaiting bank mandate
          </span>
        </article>

        <article className="flex h-full flex-col justify-between gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Documents Ready
          </span>
          <p className="font-headline text-headline-md text-success tabular-nums">
            {docsReadyCount} of {documents.length} Ready
          </p>
          <span className="font-body text-body-md text-light-on-surface-variant">
            {pendingDocsCount === 0
              ? 'All required documents ready'
              : `${pendingDocsCount} document${pendingDocsCount === 1 ? '' : 's'} pending`}
          </span>
        </article>

        <article className="flex h-full flex-col justify-between gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Total Protection
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
            ₹4,00,000
          </p>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Plus ₹3,000/mo pension goal
          </span>
        </article>
      </section>

      {/* Main Dashboard Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: My Scheme Applications & Active Cover */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-title text-headline-md text-light-on-surface">
              My Scheme Applications
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              Updated Dec 14, 2026
            </span>
          </div>

          {applications.map((app, index) => (
            <article
              key={app.referenceId}
              className="flex flex-col gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {index === 2 ? app.schemeCode : app.referenceId}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectScheme(app.schemeId)}
                    className="text-left font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change cursor-pointer"
                  >
                    {app.schemeName}
                  </button>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {app.tagline}
                  </p>
                </div>
                <span
                  className={
                    app.statusVariant === 'warning'
                      ? 'inline-flex items-center gap-1.5 rounded-full bg-warning-container px-3 py-1 font-label text-label-sm text-on-warning-container'
                      : 'inline-flex items-center gap-1.5 rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container'
                  }
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {app.statusIcon}
                  </span>
                  {app.statusLabel}
                </span>
              </div>

              {index < 2 && (
                <dl className="grid grid-cols-3 gap-3 rounded border border-light-outline-variant bg-light-surface-container-low p-3">
                  {app.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        {m.label}
                      </dt>
                      <dd className="font-title text-title-md text-light-on-surface tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {index === 0 && app.timeline && (
                <ol className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4 text-body-md">
                  {app.timeline.map((step, i) => (
                    <li
                      key={i}
                      className={`flex items-center gap-3 ${
                        step.status === 'upcoming'
                          ? 'text-light-on-surface-variant'
                          : 'text-light-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-title-lg ${
                          step.status === 'done'
                            ? 'text-success'
                            : step.status === 'pending'
                              ? 'text-warning'
                              : 'text-light-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {step.status === 'done'
                          ? 'check_circle'
                          : step.status === 'pending'
                            ? 'pending'
                            : 'radio_button_unchecked'}
                      </span>
                      <span>{step.label}</span>
                    </li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </section>

        {/* Right Column: Saved Eligibility Profile & Document Checklist */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          {/* Saved Profile Details */}
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Saved Worker Details
              </h2>
              <button
                type="button"
                onClick={onOpenEditProfile}
                className="font-label text-label-lg text-light-primary hover:underline cursor-pointer"
              >
                Update
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">Age</dt>
                <dd className="font-title text-title-md text-light-on-surface tabular-nums">
                  {profile.age} years
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Monthly Income
                </dt>
                <dd className="font-title text-title-md text-light-on-surface tabular-nums">
                  ₹{profile.income.toLocaleString('en-IN')}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Occupation
                </dt>
                <dd className="font-title text-title-md text-light-on-surface">
                  {OCCUPATION_LABELS[profile.occupation]}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Location
                </dt>
                <dd className="font-title text-title-md text-light-on-surface">
                  {profile.location}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Mobile Number
                </dt>
                <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {profile.mobile}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Bank Account
                </dt>
                <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {profile.bankAccount}
                </dd>
              </div>
            </dl>
          </div>

          {/* Document Readiness Checklist */}
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Document Readiness
              </h2>
              <span className="inline-flex items-center rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container tabular-nums">
                {docsReadyCount} of {documents.length} Ready
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {documents.map((doc) => (
                <label
                  key={doc.id}
                  className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface p-3 cursor-pointer hover:border-light-primary transition-colors duration-state-change"
                >
                  <input
                    type="checkbox"
                    checked={doc.checked}
                    onChange={() => onToggleDocument(doc.id)}
                    className="h-5 w-5 rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">
                    {doc.profileTitle}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
