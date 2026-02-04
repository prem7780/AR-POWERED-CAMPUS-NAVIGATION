import React from 'react';
import ReactMarkdown from 'react-markdown';
import { X, Share2, Bookmark } from 'lucide-react';

interface AnalysisResultProps {
  content: string;
  onClose: () => void;
  imageSrc: string | null;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ content, onClose, imageSrc }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md glass-panel rounded-3xl overflow-hidden flex flex-col max-h-[85vh] animate-in slide-in-from-bottom duration-300">
        
        {/* Header Image */}
        <div className="relative h-48 bg-gray-800 shrink-0">
          {imageSrc ? (
            <img src={imageSrc} alt="Analyzed" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">No Image</div>
          )}
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 text-left">
          <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10 flex gap-3 bg-black/20">
            <button className="flex-1 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors">
                <Bookmark size={16} /> Save Location
            </button>
            <button className="flex-none p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors">
                <Share2 size={18} />
            </button>
        </div>

      </div>
    </div>
  );
};
