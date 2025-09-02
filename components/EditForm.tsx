import React, { useState } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { Language } from '../types';
import { EditIcon } from './icons/EditIcon';

interface EditFormProps {
  isEditing: boolean;
  onSubmit: (prompt: string) => void;
  language: Language;
}

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 rtl:ml-0 rtl:-mr-1 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const EditForm: React.FC<EditFormProps> = ({ isEditing, onSubmit, language }) => {
  const [prompt, setPrompt] = useState('');
  const t = useTranslations(language);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row items-center gap-3">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={t.editPlaceholder}
        rows={2}
        className="w-full p-4 text-gray-800 dark:text-gray-200 bg-white/80 dark:bg-gray-800/50 backdrop-blur-md rounded-lg border border-cyan-300 dark:border-gray-700/50 focus:ring-2 focus:ring-sky-400 dark:focus:ring-sky-500 focus:outline-none transition-all duration-300 shadow-lg resize-none placeholder:text-gray-500 dark:placeholder:text-gray-400"
        disabled={isEditing}
      />
      <button
        type="submit"
        disabled={isEditing || !prompt.trim()}
        className="w-full sm:w-auto h-14 px-8 py-2 flex items-center justify-center font-semibold text-white bg-gradient-to-r from-violet-500 to-purple-600 rounded-lg shadow-lg hover:from-violet-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 focus:ring-purple-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
      >
        {isEditing ? (
            <>
                <LoadingSpinner />
                <span className="ms-2">{t.editing}</span>
            </>
        ) : (
          <>
            <EditIcon className="w-5 h-5" />
            <span className="ms-2">{t.edit}</span>
          </>
        )}
      </button>
    </form>
  );
};