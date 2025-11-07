
import React, { useState } from 'react';
import type { GeneratedPost } from '../types';

interface PostPreviewProps {
  post: GeneratedPost;
}

export const PostPreview: React.FC<PostPreviewProps> = ({ post }) => {
  const [captionCopied, setCaptionCopied] = useState(false);
  const [sharedClicked, setSharedClicked] = useState(false);

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(post.caption);
    setCaptionCopied(true);
    setTimeout(() => setCaptionCopied(false), 2000);
  };

  const handleDownloadImage = () => {
    const link = document.createElement('a');
    link.href = post.imageUrl;
    link.download = 'linkupost-infographic.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    // 1. Copy caption to clipboard
    navigator.clipboard.writeText(post.caption);
    
    // 2. Download the infographic image
    handleDownloadImage();
    
    // 3. Open LinkedIn in a new tab
    window.open('https://www.linkedin.com/feed/', '_blank');
    
    // 4. Update UI to give feedback
    setSharedClicked(true);
    setTimeout(() => setSharedClicked(false), 5000); // Reset after 5 seconds
  };
  
  const formattedCaption = post.caption.split('\n').map((line, index) => (
    <p key={index} className="mb-2">{line || '\u00A0'}</p> // Use non-breaking space for empty lines
  ));

  return (
    <div className="w-full animate-fade-in">
      <h2 className="text-2xl font-bold mb-4 text-center text-cyan-400">Your Post is Ready!</h2>
      <div className="bg-slate-900 rounded-lg overflow-hidden shadow-2xl border border-slate-700">
        <div className="p-4 bg-slate-800 border-b border-slate-700">
          <h3 className="font-semibold text-lg text-white">Generated Infographic</h3>
        </div>
        <div className="p-6 bg-slate-800/50 flex justify-center">
            <img src={post.imageUrl} alt="Generated Infographic" className="max-w-full h-auto rounded-md shadow-lg object-contain max-h-[400px]" />
        </div>
        <div className="p-4 bg-slate-800 border-t border-slate-700">
           <h3 className="font-semibold text-lg text-white">Generated Caption</h3>
        </div>
        <div className="p-6 text-slate-300 text-base leading-relaxed whitespace-pre-wrap font-mono">
            {formattedCaption}
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-4">
        <button
          onClick={handleShare}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 ease-in-out flex items-center justify-center space-x-2"
        >
          <i className="fab fa-linkedin"></i>
          <span>Share on LinkedIn</span>
        </button>
        {sharedClicked && (
           <p className="text-center text-green-400 text-sm animate-pulse">
            Image downloaded & caption copied! Now, just upload and paste on LinkedIn.
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleDownloadImage}
            className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 ease-in-out flex items-center justify-center space-x-2"
          >
            <i className="fa-solid fa-download"></i>
            <span>Download Infographic</span>
          </button>
          <button
            onClick={handleCopyCaption}
            className="flex-1 bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 ease-in-out flex items-center justify-center space-x-2"
          >
            <i className={`fa-solid ${captionCopied ? 'fa-check' : 'fa-copy'}`}></i>
            <span>{captionCopied ? 'Copied!' : 'Copy Caption'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};