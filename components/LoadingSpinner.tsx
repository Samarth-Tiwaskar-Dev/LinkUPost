
import React, { useState, useEffect } from 'react';

const messages = [
  "Contacting AI muse...",
  "Generating creative sparks...",
  "Crafting the perfect infographic...",
  "Writing a viral caption...",
  "Polishing the final post...",
  "Almost there, this is a good one!",
];

export const LoadingSpinner: React.FC = () => {
  const [message, setMessage] = useState(messages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center flex flex-col items-center justify-center space-y-4">
      <i className="fa-solid fa-spinner fa-spin text-5xl text-cyan-400"></i>
      <p className="text-xl text-slate-300 font-semibold animate-pulse">{message}</p>
      <p className="text-slate-400">This can take up to a minute, especially for the infographic.</p>
    </div>
  );
};
