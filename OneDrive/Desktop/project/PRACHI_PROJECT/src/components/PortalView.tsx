import React, { useEffect, useMemo, useState } from 'react';
import {
  HERO_ILLUSTRATION_URL,
  OCCUPATION_LABELS,
  SCHEMES,
} from '../data/schemes';
import { TRANSLATIONS } from '../data/translations';
import { api } from '../services/api';
import {
  DocumentItem,
  LanguageCode,
  OccupationKey,
  SchemeCategory,
  TrackedApplication,
  WorkerProfile,
} from '../types';

interface PortalViewProps {
  language: LanguageCode;
  profile: WorkerProfile;
  documents: DocumentItem[];
  applications: TrackedApplication[];
  onUpdateProfile: (updates: Partial<WorkerProfile>) => void;
  onToggleDocument: (docId: string) => void;
  onSelectScheme: (schemeId: string) => void;
}

export const PortalView: React.FC<PortalViewProps> = ({
  language,
  profile,
  documents,
  applications,
  onUpdateProfile,
  onToggleDocument,
  onSelectScheme,
}) => {
  const t = TRANSLATIONS[language];

  // Local form draft synced with profile
  const [ageInput, setAgeInput] = useState(String(profile.age));
  const [occupationInput, setOccupationInput] = useState<OccupationKey>(profile.occupation);
  const [incomeInput, setIncomeInput] = useState(String(profile.income));
  const [locationInput, setLocationInput] = useState(profile.location);
  const [activeFilter, setActiveFilter] = useState<'all' | SchemeCategory>('all');

  useEffect(() => {
    setAgeInput(String(profile.age));
    setOccupationInput(profile.occupation);
    setIncomeInput(String(profile.income));
    setLocationInput(profile.location);
  }, [profile.age, profile.occupation, profile.income, profile.location]);

  // Hero image fallback state
  const [heroImgError, setHeroImgError] = useState(false);

  // Tracking lookup
  const [trackingQuery, setTrackingQuery] = useState('SYM-KA-2026-8841');
  const [trackedRef, setTrackedRef] = useState('SYM-KA-2026-8841');
  const [trackingError, setTrackingError] = useState('');
  const [remoteTrackedApp, setRemoteTrackedApp] = useState<TrackedApplication | null>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  const effectiveAge = profile.age;
  const effectiveOccupation = profile.occupation;
  const effectiveIncome = profile.income;

  const matchedSchemes = useMemo(() => {
    return SCHEMES.filter((s) => {
      const ageOk = effectiveAge >= s.minAge && effectiveAge <= s.maxAge;
      const incomeOk = effectiveIncome <= s.maxIncome;
      const occOk = s.occupations.includes(effectiveOccupation);
      return ageOk && incomeOk && occOk;
    });
  }, [effectiveAge, effectiveIncome, effectiveOccupation]);

  const visibleSchemes = useMemo(() => {
    return matchedSchemes.filter(
      (s) => activeFilter === 'all' || s.category === activeFilter
    );
  }, [matchedSchemes, activeFilter]);

  const docsReadyCount = documents.filter((d) => d.checked).length;

  const trackedApp = useMemo(() => {
    const normalized = trackedRef.trim().toUpperCase();
    return applications.find(
      (a) =>
        a.referenceId.toUpperCase() === normalized ||
        a.schemeCode.toUpperCase() === normalized
    );
  }, [applications, trackedRef]) ?? remoteTrackedApp;

  const handleEligibilitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = Math.min(100, Math.max(16, parseInt(ageInput, 10) || 32));
    const parsedIncome = Math.max(0, parseInt(incomeInput, 10) || 0);
    setAgeInput(String(parsedAge));
    setIncomeInput(String(parsedIncome));
    onUpdateProfile({
      age: parsedAge,
      occupation: occupationInput,
      income: parsedIncome,
      location: locationInput.trim() || 'Karnataka',
    });
  };

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const reference = trackingQuery.trim();
    if (!reference) { setTrackingError('Enter your application reference number.'); return; }
    setTrackingLoading(true);
    setTrackingError('');
    setRemoteTrackedApp(null);
    setTrackedRef(reference);
    try {
      const result = await api.trackApplication(reference);
      if (!applications.some((item) => item.referenceId === result.referenceId)) {
        // The backend is the source of truth; show the returned application immediately.
        setRemoteTrackedApp(result);
      } else {
        setRemoteTrackedApp(null);
      }
    } catch (error) {
      setRemoteTrackedApp(null);
      setTrackingError(error instanceof Error ? error.message : 'Unable to find this application.');
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-gutter-lg py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span
              role="status"
              className="inline-flex items-center gap-2 rounded-full bg-success-container px-3.5 py-1.5 font-label text-label-sm text-on-success-container"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                shield_with_heart
              </span>
              <span>{t.heroBadge}</span>
            </span>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              {t.heroTitle}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#eligibility"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  fact_check
                </span>
                <span>{t.heroCtaPrimary}</span>
              </a>

              <a
                href="#documents"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-6 py-3.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <span>{t.heroCtaSecondary}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3">
              {!heroImgError ? (
                <img
                  src={HERO_ILLUSTRATION_URL}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  alt="Illustration of construction worker, street vendor, and tailor representing unorganized-sector workers"
                  className="w-full h-auto rounded object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded bg-light-surface-container p-6 text-center">
                  <span className="material-symbols-outlined text-5xl text-light-primary" aria-hidden="true">
                    diversity_3
                  </span>
                  <p className="font-title text-title-md text-light-on-surface">
                    Welfare Support for Every Worker
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                    Construction workers, street vendors, daily-wage labourers, and domestic staff.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step How It Works Strip */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="mx-auto max-w-7xl px-gutter-lg py-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums">
                1
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">{t.step1Title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.step1Desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent font-label text-label-lg tabular-nums">
                2
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">{t.step2Title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.step2Desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success text-on-success font-label text-label-lg tabular-nums">
                3
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">{t.step3Title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.step3Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Eligibility Checker & Scheme Explorer */}
      <section id="eligibility" className="mx-auto max-w-7xl px-gutter-lg py-section">
        <div className="flex flex-col gap-2 mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            {t.checkerTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            {t.checkerSubtitle}
          </p>
        </div>

        {/* Eligibility Form Card */}
        <form
          onSubmit={handleEligibilitySubmit}
          className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm mb-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-lg text-light-on-surface">
                Your Age (Years)
              </span>
              <input
                type="number"
                min={16}
                max={100}
                value={ageInput}
                onChange={(e) => {
                  setAgeInput(e.target.value);
                }}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </label>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-lg text-light-on-surface">Occupation</span>
              <select
                value={occupationInput}
                onChange={(e) => {
                  const occ = e.target.value as OccupationKey;
                  setOccupationInput(occ);
                }}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              >
                {(Object.keys(OCCUPATION_LABELS) as OccupationKey[]).map((key) => (
                  <option key={key} value={key}>
                    {OCCUPATION_LABELS[key]}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-lg text-light-on-surface">
                Monthly Income (₹)
              </span>
              <input
                type="number"
                min={0}
                step={500}
                value={incomeInput}
                onChange={(e) => {
                  setIncomeInput(e.target.value);
                }}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </label>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-lg text-light-on-surface">
                State / Location
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3.5 text-title-lg text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-11 pr-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </div>
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-5">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Showing{' '}
              <strong className="text-light-on-surface tabular-nums">
                {matchedSchemes.length} eligible scheme{matchedSchemes.length === 1 ? '' : 's'}
              </strong>{' '}
              for a {effectiveAge}-year-old {OCCUPATION_LABELS[effectiveOccupation]} earning ₹
              {effectiveIncome.toLocaleString('en-IN')}/month.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search_check
              </span>
              <span>{t.updateSchemesBtn}</span>
            </button>
          </div>
          {occupationInput === 'government-employee' && (
            <div className="mt-5 rounded-md border border-light-outline-variant bg-light-surface-container-low p-4 text-sm text-light-on-surface">
              <strong>Government service pension guidance:</strong> Central and State Government employees may be covered by NPS, UPS (where adopted and eligible), or an applicable state/legacy pension arrangement depending on employer, appointment date and service rules. PM-SYM is for eligible unorganised workers, not regular government employees. Confirm the applicable rules with your department's DDO/HR or pension office. APY may be considered only if you meet its current eligibility rules, including the non-income-tax-payer condition.
            </div>
          )}
        </form>

        {/* Scheme Recommendations Grid */}
        <div id="schemes" className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h3 className="font-title text-headline-md text-light-on-surface">
            {t.recommendedTitle}
          </h3>
          <div role="group" aria-label="Filter by scheme type" className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'pension', label: t.filterPension },
                { id: 'insurance', label: t.filterInsurance },
              ] as const
            ).map((chip) => {
              const isSelected = activeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveFilter(chip.id)}
                  className={
                    isSelected
                      ? 'rounded-full bg-light-primary px-4 py-1.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                      : 'rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-1.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                  }
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-6">
          {visibleSchemes.length === 0 ? (
            <div className="col-span-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-8 text-center">
              <p className="font-title text-title-lg text-light-on-surface mb-2">
                No schemes matched this filter
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant mb-4">
                Try selecting &ldquo;All Eligible&rdquo; or adjusting your age or monthly income above.
              </p>
              {activeFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="rounded-full bg-light-primary px-5 py-2 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container cursor-pointer"
                >
                  Show All Eligible
                </button>
              )}
            </div>
          ) : (
            visibleSchemes.map((scheme) => (
              <article
                key={scheme.id}
                className="flex h-full flex-col justify-between gap-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-light-primary">
                      {scheme.code}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container">
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        check_circle
                      </span>
                      Eligible
                    </span>
                  </div>

                  <header className="flex flex-col gap-1">
                    <h4 className="font-title text-title-lg text-light-on-surface">
                      {scheme.name}
                    </h4>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                      {scheme.tagline}
                    </p>
                  </header>

                  <dl className="grid grid-cols-3 gap-2 sm:gap-3 rounded border border-light-outline-variant bg-light-surface-container-low p-3">
                    <div className="min-w-0">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        Benefit
                      </dt>
                      <dd className="font-title text-label-lg sm:text-title-md text-light-on-surface tabular-nums">
                        {scheme.benefit}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        Contribution
                      </dt>
                      <dd className="font-title text-label-lg sm:text-title-md text-light-on-surface tabular-nums">
                        {scheme.contribution}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        Age Limit
                      </dt>
                      <dd className="font-title text-label-lg sm:text-title-md text-light-on-surface tabular-nums">
                        {scheme.ageRange}
                      </dd>
                    </div>
                  </dl>
                </div>

                <footer className="border-t border-light-outline-variant pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectScheme(scheme.id)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container cursor-pointer"
                  >
                    <span>{t.viewDocsApply}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Document Checklist & Application Tracking */}
      <section
        id="documents"
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="mx-auto max-w-7xl px-gutter-lg py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Document Checklist */}
            <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-title text-headline-md text-light-on-surface">
                    {t.docChecklistTitle}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {t.docChecklistSubtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-container px-3.5 py-1.5 font-label text-label-sm text-on-success-container tabular-nums">
                  {docsReadyCount} of {documents.length} Ready
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {documents.map((doc) => (
                  <label
                    key={doc.id}
                    className="flex items-start gap-4 rounded border border-light-outline-variant bg-light-surface p-4 cursor-pointer hover:border-light-primary transition-colors duration-state-change"
                  >
                    <input
                      type="checkbox"
                      checked={doc.checked}
                      onChange={() => onToggleDocument(doc.id)}
                      className="mt-0.5 h-5 w-5 rounded border-light-outline text-light-primary focus:ring-light-primary"
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-title-md text-light-on-surface">
                        {doc.title}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {doc.description}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Application Guidance & Tracking Card */}
            <div
              id="tracking"
              className="lg:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm flex flex-col gap-6"
            >
              <div>
                <h2 className="font-title text-headline-md text-light-on-surface mb-1">
                  {t.trackingTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.trackingSubtitle}
                </p>
              </div>

              <form onSubmit={handleTrackSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={trackingQuery}
                  onChange={(e) => setTrackingQuery(e.target.value)}
                  aria-label="Application reference ID"
                  placeholder="e.g. SYM-KA-2026-8841"
                  className="flex-1 rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
                <button
                  type="submit"
                  className="rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer shrink-0"
                >
                  {trackingLoading ? 'Checking…' : t.trackBtn}
                </button>
              </form>
              {trackingError && <p role="alert" className="text-sm text-red-700">{trackingError}</p>}

              {trackedApp ? (
                <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      {trackedApp.referenceId}
                    </span>
                    <span
                      className={
                        trackedApp.statusVariant === 'warning'
                          ? 'inline-flex items-center gap-1 rounded-full bg-warning-container px-3 py-1 font-label text-label-sm text-on-warning-container'
                          : 'inline-flex items-center gap-1 rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container'
                      }
                    >
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        {trackedApp.statusIcon}
                      </span>
                      {trackedApp.statusLabel}
                    </span>
                  </div>

                  {trackedApp.timeline && (
                    <ol className="flex flex-col gap-3 text-body-md">
                      {trackedApp.timeline.map((step, i) => (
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
                </div>
              ) : (
                <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-2">
                  <p className="font-title text-title-md text-light-on-surface">
                    No application found for &ldquo;{trackedRef}&rdquo;
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Try a sample reference:{' '}
                    {applications.map((app, idx) => (
                      <React.Fragment key={app.referenceId}>
                        <button
                          type="button"
                          onClick={() => {
                            setTrackingQuery(app.referenceId);
                            setTrackedRef(app.referenceId);
                          }}
                          className="font-mono text-mono-md text-light-primary hover:underline cursor-pointer"
                        >
                          {app.referenceId}
                        </button>
                        {idx < applications.length - 1 ? ', ' : '.'}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              )}

              <div className="rounded border border-light-outline-variant bg-light-surface p-4 flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  support_agent
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-light-on-surface">
                    {t.needHelpTitle}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Visit your nearest Common Service Centre (CSC) with your Aadhaar and bank
                    passbook, or call the e-Shram Helpline at{' '}
                    <strong className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      14434
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
