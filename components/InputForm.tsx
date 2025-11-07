
import React from 'react';

interface InputFormProps {
  sourceText: string;
  setSourceText: (text: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ sourceText, setSourceText, onGenerate, isLoading }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
      <h2 className="text-xl font-semibold mb-4 text-cyan-400">1. Paste AI News Article</h2>
      <p className="text-slate-400 mb-4 text-sm">
        Enter the latest AI news, a breakthrough, or a topic you want to post about.
      </p>
      <textarea
        value={sourceText}
        onChange={(e) => setSourceText(e.target.value)}
        placeholder="e.g., Researchers at Acme Corp have developed a new model that can predict..."
        className="w-full h-48 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow resize-y text-slate-300"
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isLoading || !sourceText}
        className="w-full mt-4 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-all duration-300 ease-in-out flex items-center justify-center space-x-2 transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <i className="fa-solid fa-spinner fa-spin"></i>
            <span>Generating...</span>
          </>
        ) : (
          <>
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            <span>Generate Post</span>
          </>
        )}
      </button>
    </div>
  );
};
