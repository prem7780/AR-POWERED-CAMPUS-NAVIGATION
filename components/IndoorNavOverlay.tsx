import React from 'react';
import { ArrowBigUp, ArrowBigLeft, ArrowBigRight, ArrowDown, MapPin, RefreshCcw } from 'lucide-react';
import { IndoorStep } from '../types';

interface IndoorNavOverlayProps {
  steps: IndoorStep[];
  currentStepIndex: number;
  onNextStep: () => void;
  onCancel: () => void;
}

export const IndoorNavOverlay: React.FC<IndoorNavOverlayProps> = ({ steps, currentStepIndex, onNextStep, onCancel }) => {
  const currentStep = steps[currentStepIndex];
  const isFinished = currentStepIndex >= steps.length;

  if (!currentStep && !isFinished) return null;

  const renderArrow = (direction: string) => {
    switch (direction) {
      case 'left': return <ArrowBigLeft size={120} className="text-cyan-400 animate-pulse drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />;
      case 'right': return <ArrowBigRight size={120} className="text-cyan-400 animate-pulse drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />;
      case 'uturn': return <RefreshCcw size={100} className="text-yellow-400 animate-spin-slow drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" />;
      case 'arrive': return <MapPin size={100} className="text-emerald-500 animate-bounce drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]" />;
      case 'stairs_up': return <ArrowBigUp size={120} className="text-purple-400 animate-bounce drop-shadow-[0_0_15px_rgba(192,132,252,0.8)]" />;
      case 'stairs_down': return <ArrowDown size={120} className="text-purple-400 animate-bounce drop-shadow-[0_0_15px_rgba(192,132,252,0.8)]" />;
      default: return <ArrowBigUp size={120} className="text-cyan-400 animate-pulse drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />;
    }
  };

  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center">
      
      {/* 3D-ish Arrow in Center Screen */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-80 perspective-500">
         <div className="transform rotate-x-12">
            {!isFinished && renderArrow(currentStep.direction)}
         </div>
      </div>

      {/* Top Instruction Card */}
      <div className="mt-20 w-[90%] max-w-md pointer-events-auto animate-in slide-in-from-top duration-500">
        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-black/60 backdrop-blur-xl">
           {isFinished ? (
              <div className="text-center">
                  <h3 className="text-xl font-bold text-emerald-400 mb-2">You have arrived!</h3>
                  <button onClick={onCancel} className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-full font-medium">
                      Done
                  </button>
              </div>
           ) : (
              <div className="flex gap-4 items-center">
                 <div className="w-12 h-12 rounded-full bg-cyan-900/50 border border-cyan-500/50 flex items-center justify-center font-bold text-xl text-cyan-400">
                    {currentStepIndex + 1}
                 </div>
                 <div className="flex-1">
                    <p className="text-white font-medium text-lg leading-tight">{currentStep.instruction}</p>
                    <p className="text-cyan-400/80 text-xs mt-1 uppercase tracking-widest">
                        {currentStep.direction.replace('_', ' ')}
                    </p>
                 </div>
              </div>
           )}
        </div>
      </div>

      {/* Bottom Controls */}
      {!isFinished && (
          <div className="absolute bottom-32 w-full px-6 flex justify-between pointer-events-auto">
              <button onClick={onCancel} className="px-4 py-2 bg-black/40 text-white/70 rounded-full border border-white/10 hover:bg-black/60 backdrop-blur-md">
                  Exit Nav
              </button>
              <button 
                onClick={onNextStep}
                className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full shadow-lg shadow-cyan-500/30 flex items-center gap-2"
              >
                  Next Step <ArrowBigRight size={20} fill="currentColor" />
              </button>
          </div>
      )}
    </div>
  );
};
