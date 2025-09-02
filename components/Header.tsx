import React from 'react';
import { Language } from '../types';
import { useTranslations } from '../hooks/useTranslations';
import { LanguageIcon } from './icons/LanguageIcon';

interface HeaderProps {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const t = useTranslations(language);

  const toggleLanguage = () => {
    setLanguage(language === Language.EN ? Language.AR : Language.EN);
  };

  return (
    <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex justify-between items-center z-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
        {t.title}
      </h1>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <button
          onClick={toggleLanguage}
          aria-label={t.toggleLanguage}
          className="p-2 rounded-full text-gray-700 dark:text-gray-300 bg-white/80 dark:bg-gray-800/20 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800/40 border border-cyan-300 dark:border-gray-700/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          <LanguageIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
