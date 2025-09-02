import React, { useState, useEffect, useCallback } from 'react';
import { Language } from './types';
import { generateImage, editImage } from './services/geminiService';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { ImageDisplay } from './components/ImageDisplay';
import Snowfall from './components/Snowfall';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  useEffect(() => {
    // Set dark theme permanently
    document.documentElement.classList.add('dark');
  }, []);
  
  useEffect(() => {
    const root = window.document.documentElement;
    root.lang = language;
    root.dir = language === Language.AR ? 'rtl' : 'ltr';
  }, [language]);

  const handleGenerateImage = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    try {
      const imageUrl = await generateImage(prompt);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError((err as Error).message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleEditImage = useCallback(async (prompt: string) => {
    if (!generatedImage) return;

    setIsEditing(true);
    setError(null);
    try {
      const imageUrl = await editImage(generatedImage, prompt);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError((err as Error).message || 'An unknown error occurred.');
    } finally {
      setIsEditing(false);
    }
  }, [generatedImage]);

  return (
    <>
      <Snowfall />
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 pt-28 sm:p-6 sm:pt-28 text-gray-800 dark:text-gray-100 bg-gradient-to-br from-slate-50 via-sky-100 to-cyan-200 dark:from-slate-900 dark:via-indigo-900/60 dark:to-slate-900 overflow-y-auto">
        <Header language={language} setLanguage={setLanguage} />
        <main className="w-full max-w-2xl flex flex-col items-center gap-6 z-0">
          <ImageDisplay 
            isLoading={isLoading}
            isEditing={isEditing}
            imageUrl={generatedImage} 
            error={error} 
            language={language}
            onEdit={handleEditImage}
          />
          <PromptForm 
            isLoading={isLoading} 
            onSubmit={handleGenerateImage} 
            language={language}
          />
        </main>
      </div>
    </>
  );
};

export default App;
