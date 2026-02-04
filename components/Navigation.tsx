import React from 'react';
import { Camera, Map as MapIcon, Calendar } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { id: AppView.MAP, icon: MapIcon, label: 'Campus' },
    { id: AppView.EVENTS, icon: Calendar, label: 'Events' },
    { id: AppView.AR, icon: Camera, label: 'Scanner' },
  ];

  // Don't show navigation if in Admin or Login mode
  if (currentView === AppView.ADMIN || currentView === AppView.LOGIN) return null;

  return (
    <div className="fixed bottom-6 left-4 right-4 h-16 glass-panel rounded-2xl flex items-center justify-around z-50 shadow-2xl shadow-cyan-900/20 border border-white/10">
      {navItems.map((item) => {
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`flex flex-col items-center justify-center w-16 h-16 transition-all duration-300 ${
              isActive ? 'text-cyan-400 scale-110 -translate-y-2' : 'text-gray-400 hover:text-white'
            }`}
          >
            <div className={`p-2 rounded-full transition-all ${isActive ? 'bg-cyan-950 border border-cyan-700 shadow-lg shadow-cyan-500/30' : ''}`}>
              <item.icon size={isActive ? 24 : 22} />
            </div>
            {isActive && <span className="text-[10px] font-medium mt-1 absolute -bottom-4">{item.label}</span>}
          </button>
        );
      })}
    </div>
  );
};