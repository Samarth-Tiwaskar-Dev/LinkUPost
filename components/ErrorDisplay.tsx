
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="text-center bg-red-900/50 border border-red-700 p-6 rounded-lg">
      <div className="flex flex-col items-center justify-center space-y-3">
        <i className="fa-solid fa-triangle-exclamation text-4xl text-red-400"></i>
        <p className="text-lg font-semibold text-red-300">An Error Occurred</p>
        <p className="text-red-400">{message}</p>
      </div>
    </div>
  );
};
