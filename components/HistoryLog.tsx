
import React from 'react';
import type { HistoryItem } from '../types';

interface HistoryLogProps {
  history: HistoryItem[];
}

export const HistoryLog: React.FC<HistoryLogProps> = ({ history }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="mt-8 bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
      <h2 className="text-xl font-semibold mb-4 text-cyan-400">Post History</h2>
      {history.length === 0 ? (
        <p className="text-slate-400 text-sm">No posts generated yet.</p>
      ) : (
        <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
          {history.map((item, index) => (
            <li key={index} className="bg-slate-900 p-3 rounded-md border border-slate-700">
              <p className="text-slate-300 text-sm truncate">{item.sourceText}</p>
              <p className="text-slate-500 text-xs mt-1">{formatDate(item.date)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
