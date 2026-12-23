import React from 'react';
import { TRANSLATIONS } from '../data/translations';
import { AppView, LanguageCode, WorkerProfile } from '../types';

interface HeaderProps {
  currentView: AppView;
  language: LanguageCode;
  profile: WorkerProfile;
  onSelectLanguage: (lang: LanguageCode) => void;
  onNavigatePortal: (sectionId?: string) => void;
  onOpenAuthModal: () => void;
  onNavigateDashboard: () => void;
  onOpenEditProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  language,
  profile,
  onSelectLanguage,
  onNavigatePortal,
  onOpenAuthModal,
  onNavigateDashboard,
  onOpenEditProfile,
}) => {
  const t = TRANSLATIONS[language];

  const handleProfileClick = () => {
    if (!profile.isSignedIn) {
      onOpenAuthModal();
    } else if (currentView === 'dashboard') {
      onOpenEditProfile();
    } else {
      onNavigateDashboard();
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-gutter-lg py-4">
        <button
          type="button"
          onClick={() => onNavigatePortal('top')}
          className="flex min-w-0 items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              verified_user
            </span>
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-title text-title-md text-light-on-surface truncate">
              {t.brandTitle}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate">
              {t.brandSubtitle}
            </span>
          </div>
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigatePortal('eligibility')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navEligibility}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePortal('schemes')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'scheme-detail'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            {t.navSchemes}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePortal('documents')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navDocuments}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePortal('tracking')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navTracking}
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label="Language selector"
            className="hidden sm:inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-1"
          >
            {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => {
              const label =
                code === 'en' ? 'English' : code === 'kn' ? 'ಕನ್ನಡ' : 'हिन्दी';
              const active = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectLanguage(code)}
                  className={
                    active
                      ? 'rounded-full bg-light-primary px-3 py-1 font-label text-label-sm text-light-on-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                      : 'rounded-full px-3 py-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleProfileClick}
            className={
              profile.isSignedIn && currentView === 'dashboard'
                ? 'inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-light-primary bg-light-secondary-container px-4 py-2 font-label text-label-lg text-light-on-secondary-container transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer'
                : 'inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-lg text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer'
            }
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person
            </span>
            <span className="whitespace-nowrap">
              {profile.isSignedIn ? profile.name : t.workerLogin}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
