
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Updated Logo SVG to match the provided image */}
          <svg
            className="w-9 h-9 text-white"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M85 95H15C12.2386 95 10 92.7614 10 90V10C10 7.23858 12.2386 5 15 5H65L90 30V90C90 92.7614 87.7614 95 85 95Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M65 5V30H90" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Corrected mountains path: two filled triangles */}
            <path d="M28 75 L 43 50 L 58 75 Z" fill="currentColor"/>
            <path d="M53 75 L 63 60 L 73 75 Z" fill="currentColor"/>
            {/* Sun */}
            <path d="M65 48C67.7614 48 70 45.7614 70 43C70 40.2386 67.7614 38 65 38C62.2386 38 60 40.2386 60 43C60 45.7614 62.2386 48 65 48Z" fill="currentColor"/>
            {/* .AI text */}
            <text x="50" y="90" fontFamily="sans-serif" fontSize="16" fill="currentColor" textAnchor="middle" fontWeight="bold">.AI</text>
          </svg>
          {/* Using font-serif to match the logo text style */}
          <h1 className="text-xl md:text-2xl font-bold text-white font-serif">Linkupost</h1>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/google/genai-js"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition-colors"
            aria-label="View on GitHub"
          >
            <i className="fab fa-github text-2xl"></i>
          </a>
        </div>
      </div>
    </header>
  );
};