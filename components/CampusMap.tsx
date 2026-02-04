import React from 'react';
import { MapPin, Navigation, Lock } from 'lucide-react';
import { POI } from '../types';

interface CampusMapProps {
  pois: POI[];
  onOpenLogin: () => void;
}

export const CampusMap: React.FC<CampusMapProps> = ({ pois, onOpenLogin }) => {
  return (
    <div className="h-full w-full bg-slate-900 pt-16 px-4 pb-24 overflow-y-auto">
      <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Campus Map</h1>
            <p className="text-slate-400 text-sm">Explore facilities and landmarks around you.</p>
          </div>
          <button 
            onClick={onOpenLogin}
            className="p-2 text-slate-600 hover:text-cyan-400 transition-colors"
            title="Staff Login"
          >
              <Lock size={18} />
          </button>
      </div>

      {/* Mock Map Placeholder */}
      <div className="w-full h-48 bg-slate-800 rounded-2xl mb-6 relative overflow-hidden border border-slate-700">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900 via-slate-900 to-slate-900"></div>
        
        {/* Simple Grid Lines */}
        <div className="absolute inset-0" style={{ 
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
            backgroundSize: '20px 20px' 
        }}></div>

        {/* Mock Pins */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping absolute"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white relative z-10"></div>
        </div>
        
        <div className="absolute top-1/3 left-1/3">
             <MapPin size={20} className="text-cyan-400" />
        </div>
        <div className="absolute bottom-1/4 right-1/4">
             <MapPin size={20} className="text-emerald-400" />
        </div>

        <button className="absolute bottom-3 right-3 bg-slate-700/80 backdrop-blur text-xs px-3 py-1.5 rounded-lg text-white font-medium hover:bg-slate-600">
            Open Full Map
        </button>
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Nearby Locations</h2>
      <div className="space-y-3">
        {pois.map((poi) => (
          <div key={poi.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex items-center justify-between hover:bg-slate-800 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-lg ${
                poi.category === 'academic' ? 'bg-blue-500/10 text-blue-400' :
                poi.category === 'facility' ? 'bg-orange-500/10 text-orange-400' :
                'bg-purple-500/10 text-purple-400'
              }`}>
                <MapPin size={18} />
              </div>
              <div>
                <h3 className="text-white font-medium">{poi.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-1">{poi.description}</p>
                <span className="text-[10px] mt-1 inline-block px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 uppercase tracking-wide">
                    {poi.category}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2">
                <span className="text-sm font-bold text-white">{poi.distance}m</span>
                <button className="p-2 rounded-full bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600 hover:text-white transition-colors">
                    <Navigation size={16} />
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};