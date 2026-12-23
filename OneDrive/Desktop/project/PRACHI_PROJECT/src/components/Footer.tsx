import React from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LanguageCode } from '../types';

interface FooterProps {
  language: LanguageCode;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-gutter-lg py-6">
        <p className="font-body text-body-md text-light-on-surface-variant">
          {t.footerCopy}
        </p>
        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
          Helpline: 14434
        </span>
      </div>
    </footer>
  );
};
