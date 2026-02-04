import React from 'react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { CampusEvent } from '../types';

interface EventsListProps {
  events: CampusEvent[];
  onNavigateToEvent: (eventName: string) => void;
}

export const EventsList: React.FC<EventsListProps> = ({ events, onNavigateToEvent }) => {
  return (
    <div className="h-full w-full bg-slate-900 pt-16 px-4 pb-24 overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Campus Events</h1>
        <p className="text-slate-400 text-sm">Discover what's happening around you today.</p>
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 flex flex-col gap-3 hover:bg-slate-800 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-bold text-lg">{event.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{event.description}</p>
              </div>
              <div className="text-center bg-cyan-900/40 border border-cyan-800 rounded-lg p-2 min-w-[3.5rem]">
                 <span className="block text-xs text-cyan-400 font-bold uppercase">{event.date}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-slate-300 mt-2">
                <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-cyan-500" />
                    <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-emerald-500" />
                    <span>{event.locationName}</span>
                </div>
            </div>

            <button 
                onClick={() => onNavigateToEvent(event.locationName)}
                className="mt-2 w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
                <Navigation size={16} className="text-cyan-400" />
                AR Navigation
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
