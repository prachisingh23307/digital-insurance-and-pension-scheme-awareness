/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AuthModal, EditProfileModal } from './components/Modals';
import { PortalView } from './components/PortalView';
import { ProfileDashboardView } from './components/ProfileDashboardView';
import { SchemeDetailView } from './components/SchemeDetailView';
import {
  INITIAL_DOCUMENTS,
  INITIAL_WORKER_PROFILE,
  SCHEMES,
} from './data/schemes';
import { api } from './services/api';
import { AppView, DocumentItem, LanguageCode, TrackedApplication, WorkerProfile } from './types';

const STORAGE_KEYS = {
  profile: 'gov_scheme_assistant_profile_v1',
  docs: 'gov_scheme_assistant_docs_v1',
  lang: 'gov_scheme_assistant_lang_v1',
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('portal');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('pm-sym');

  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === 'en' || saved === 'kn' || saved === 'hi') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  const [profile, setProfile] = useState<WorkerProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.profile);
      if (saved) {
        return { ...INITIAL_WORKER_PROFILE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_WORKER_PROFILE;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.docs);
      if (saved) {
        const checkedMap: Record<string, boolean> = JSON.parse(saved);
        return INITIAL_DOCUMENTS.map((d) => ({
          ...d,
          checked: checkedMap[d.id] ?? d.checked,
        }));
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_DOCUMENTS;
  });
  const [applications, setApplications] = useState<TrackedApplication[]>([]);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      const map: Record<string, boolean> = {};
      documents.forEach((d) => {
        map[d.id] = d.checked;
      });
      localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }, [documents]);

  useEffect(() => {
    api.bootstrap()
      .then((data) => {
        setProfile(data.profile);
        setDocuments(data.documents);
        setApplications(data.applications);
      })
      .catch((error) => console.error('Unable to load backend data:', error));
  }, []);

  const handleUpdateProfile = async (updates: Partial<WorkerProfile>) => {
    try {
      setProfile(await api.updateProfile(updates));
    } catch (error) {
      console.error('Unable to update profile:', error);
    }
  };

  const handleToggleDocument = async (docId: string) => {
    const current = documents.find((d) => d.id === docId);
    if (!current) return;
    try {
      const saved = await api.toggleDocument(docId, !current.checked);
      setDocuments((prev) => prev.map((d) => (d.id === docId ? saved : d)));
    } catch (error) {
      console.error('Unable to update document:', error);
    }
  };

  const navigateToPortal = (sectionId?: string) => {
    setCurrentView('portal');
    if (sectionId) {
      requestAnimationFrame(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectScheme = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    setCurrentView('scheme-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSubmit = async (name: string, mobile: string) => {
    try {
      setProfile(await api.login(name, mobile));
      setIsAuthModalOpen(false);
      setCurrentView('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Unable to sign in:', error);
    }
  };

  const handleTrackApplicationFromDetail = async () => {
    try {
      const application = await api.createApplication(selectedSchemeId);
      setApplications((prev) => prev.some((item) => item.schemeId === application.schemeId)
        ? prev
        : [...prev, application]);
      setProfile((prev) => ({
        ...prev,
        isSignedIn: true,
        location: prev.location === 'Karnataka' ? 'Bengaluru, Karnataka' : prev.location,
      }));
      setCurrentView('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Unable to create application:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      setProfile(await api.logout());
      setCurrentView('portal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Unable to sign out:', error);
    }
  };

  const selectedScheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) ?? SCHEMES[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        currentView={currentView}
        language={language}
        profile={profile}
        onSelectLanguage={setLanguage}
        onNavigatePortal={navigateToPortal}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onNavigateDashboard={() => {
          setCurrentView('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenEditProfile={() => setIsEditProfileOpen(true)}
      />

      {/* Mobile language bar for small viewports */}
      <div className="sm:hidden border-b border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-2 flex items-center justify-end gap-1">
        {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => {
          const label = code === 'en' ? 'English' : code === 'kn' ? 'ಕನ್ನಡ' : 'हिन्दी';
          const active = language === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setLanguage(code)}
              className={
                active
                  ? 'rounded-full bg-light-primary px-3 py-1 font-label text-label-sm text-light-on-primary'
                  : 'rounded-full px-3 py-1 font-label text-label-sm text-light-on-surface-variant'
              }
            >
              {label}
            </button>
          );
        })}
      </div>

      <main className="flex-1">
        {currentView === 'portal' && (
          <PortalView
            language={language}
            profile={profile}
            documents={documents}
            applications={applications}
            onUpdateProfile={handleUpdateProfile}
            onToggleDocument={handleToggleDocument}
            onSelectScheme={handleSelectScheme}
          />
        )}

        {currentView === 'scheme-detail' && (
          <SchemeDetailView
            scheme={selectedScheme}
            language={language}
            profile={profile}
            documents={documents}
            onToggleDocument={handleToggleDocument}
            onBackToSchemes={() => navigateToPortal('schemes')}
            onTrackApplication={handleTrackApplicationFromDetail}
          />
        )}

        {currentView === 'dashboard' && (
          <ProfileDashboardView
            profile={profile}
            documents={documents}
            applications={applications}
            onToggleDocument={handleToggleDocument}
            onOpenEditProfile={() => setIsEditProfileOpen(true)}
            onCheckNewSchemes={() => navigateToPortal('eligibility')}
            onSelectScheme={handleSelectScheme}
            onSignOut={handleSignOut}
          />
        )}
      </main>

      <Footer language={language} />

      <AuthModal
        isOpen={isAuthModalOpen}
        initialProfile={profile}
        onClose={() => setIsAuthModalOpen(false)}
        onSubmit={handleAuthSubmit}
      />

      <EditProfileModal
        isOpen={isEditProfileOpen}
        profile={profile}
        onClose={() => setIsEditProfileOpen(false)}
        onSave={handleUpdateProfile}
      />
    </div>
  );
}
