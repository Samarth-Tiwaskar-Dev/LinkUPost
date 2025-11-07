
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { PostPreview } from './components/PostPreview';
import { HistoryLog } from './components/HistoryLog';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { generateLinkedInPost } from './services/geminiService';
import type { GeneratedPost, HistoryItem } from './types';
import { WelcomeMessage } from './components/WelcomeMessage';

const App: React.FC = () => {
  const [sourceText, setSourceText] = useState<string>('');
  const [generatedPost, setGeneratedPost] = useState<GeneratedPost | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage on initial mount
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('postHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to parse from localStorage", e);
      localStorage.removeItem('postHistory');
    }
  }, []);

  const addToHistory = useCallback((item: HistoryItem) => {
    setHistory(prevHistory => {
      const newHistory = [item, ...prevHistory];
      localStorage.setItem('postHistory', JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);

  const handleGeneratePost = async () => {
    if (!sourceText.trim()) {
      setError('Please enter some news or a topic to generate a post.');
      return;
    }

    if (history.some(item => item.sourceText === sourceText.trim())) {
      setError('This topic has already been posted. Please use a new one.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPost(null);

    try {
      const result = await generateLinkedInPost(sourceText);
      setGeneratedPost(result);
      addToHistory({ sourceText: sourceText.trim(), date: new Date().toISOString() });
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred during post generation.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <InputForm
                sourceText={sourceText}
                setSourceText={setSourceText}
                onGenerate={handleGeneratePost}
                isLoading={isLoading}
              />
              <HistoryLog history={history} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="bg-slate-800/50 rounded-lg p-6 min-h-[600px] flex flex-col justify-center items-center shadow-lg border border-slate-700">
              {isLoading && <LoadingSpinner />}
              {error && <ErrorDisplay message={error} />}
              {!isLoading && !error && generatedPost && (
                <PostPreview post={generatedPost} />
              )}
              {!isLoading && !error && !generatedPost && <WelcomeMessage />}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;