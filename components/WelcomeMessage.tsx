import React from 'react';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="text-center p-8">
      <div className="mb-6">
        <i className="fa-solid fa-wand-magic-sparkles text-6xl text-cyan-400"></i>
      </div>
      <h2 className="text-3xl font-bold text-white mb-3">Welcome to Linkupost</h2>
      <p className="text-slate-400 max-w-xl mx-auto">
        Paste an AI news article or topic on the left, and watch the magic happen. I'll generate a stunning infographic and a ready-to-publish LinkedIn caption for you.
      </p>
    </div>
  );
};