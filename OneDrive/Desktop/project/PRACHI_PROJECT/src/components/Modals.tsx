import React, { useEffect, useState } from 'react';
import { OCCUPATION_LABELS } from '../data/schemes';
import { OccupationKey, WorkerProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  initialProfile: WorkerProfile;
  onClose: () => void;
  onSubmit: (name: string, mobile: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialProfile,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState(initialProfile.name);
  const [mobile, setMobile] = useState(initialProfile.mobile.replace(/^\+91\s*/, ''));
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialProfile.isSignedIn ? initialProfile.name : '');
      setMobile(initialProfile.isSignedIn ? initialProfile.mobile.replace(/^\+91\s*/, '') : '');
      setError('');
    }
  }, [isOpen, initialProfile]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = mobile.replace(/\D/g, '');
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    const formattedMobile = `+91 ${digits.slice(-10, -5)} ${digits.slice(-5)}`;
    onSubmit(trimmedName, formattedMobile);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-scrim/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-lg flex flex-col gap-5"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
          <h3 id="auth-modal-title" className="font-headline text-headline-md text-light-on-surface">
            Worker Registration &amp; Login
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ramesh Kumar"
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Mobile Number</span>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10-digit mobile number"
              inputMode="numeric"
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          {error && (
            <p className="font-body text-body-md text-light-error">{error}</p>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
          >
            Save Profile &amp; Continue
          </button>

          <button
            type="button"
            onClick={() => onSubmit('Ramesh Kumar', '+91 98450 23190')}
            className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low px-6 py-2.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
          >
            Demo Login as Ramesh Kumar
          </button>
        </form>
      </div>
    </div>
  );
};

interface EditProfileModalProps {
  isOpen: boolean;
  profile: WorkerProfile;
  onClose: () => void;
  onSave: (updates: Partial<WorkerProfile>) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  profile,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(String(profile.age));
  const [occupation, setOccupation] = useState<OccupationKey>(profile.occupation);
  const [income, setIncome] = useState(String(profile.income));
  const [location, setLocation] = useState(profile.location);

  useEffect(() => {
    if (isOpen) {
      setName(profile.name);
      setAge(String(profile.age));
      setOccupation(profile.occupation);
      setIncome(String(profile.income));
      setLocation(profile.location);
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = Math.min(100, Math.max(16, parseInt(age, 10) || 32));
    const parsedIncome = Math.max(0, parseInt(income, 10) || 0);
    onSave({
      name: name.trim() || profile.name,
      age: parsedAge,
      occupation,
      income: parsedIncome,
      location: location.trim() || profile.location,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-scrim/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-modal-title"
        className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-lg flex flex-col gap-5"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
          <h3 id="edit-modal-title" className="font-headline text-headline-md text-light-on-surface">
            Update Worker Profile
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit profile dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Age (Years)</span>
            <input
              type="number"
              min={16}
              max={100}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Occupation</span>
            <select
              value={occupation}
              onChange={(e) => setOccupation(e.target.value as OccupationKey)}
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            >
              {(Object.keys(OCCUPATION_LABELS) as OccupationKey[]).map((key) => (
                <option key={key} value={key}>
                  {OCCUPATION_LABELS[key]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">
              Monthly Income (₹)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Location</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
};
