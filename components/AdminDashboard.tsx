import React, { useState } from 'react';
import { Plus, MapPin, Calendar, Trash2, Save, Map, Check, LogOut, Search, Filter } from 'lucide-react';
import { POI, CampusEvent } from '../types';

interface AdminDashboardProps {
  pois: POI[];
  setPois: React.Dispatch<React.SetStateAction<POI[]>>;
  events: CampusEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CampusEvent[]>>;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ pois, setPois, events, setEvents, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'pois' | 'events'>('pois');
  
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  
  // POI Form State
  const [newPoi, setNewPoi] = useState<Partial<POI>>({
    name: '',
    description: '',
    category: 'academic',
    heading: 0,
    distance: 50 // Default mock distance
  });

  // Event Form State
  const [newEvent, setNewEvent] = useState<Partial<CampusEvent>>({
    title: '',
    date: '',
    time: '',
    locationName: '',
    description: ''
  });

  // Filter Logic
  const filteredPois = pois.filter(poi => {
    const matchesSearch = poi.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          poi.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || poi.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredEvents = events.filter(event => {
    return event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
           event.locationName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleTabChange = (tab: 'pois' | 'events') => {
    setActiveTab(tab);
    setSearchTerm('');
    setFilterCategory('all');
  };

  const handleAddPoi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPoi.name || !newPoi.description) return;

    const poi: POI = {
      id: Date.now().toString(),
      name: newPoi.name,
      description: newPoi.description,
      category: newPoi.category as any,
      heading: Number(newPoi.heading),
      distance: Number(newPoi.distance)
    };

    setPois([...pois, poi]);
    setNewPoi({ name: '', description: '', category: 'academic', heading: 0, distance: 50 });
  };

  const handleDeletePoi = (id: string) => {
    setPois(pois.filter(p => p.id !== id));
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.locationName) return;

    const event: CampusEvent = {
      id: `e${Date.now()}`,
      title: newEvent.title!,
      date: newEvent.date || 'Today',
      time: newEvent.time || '12:00 PM',
      locationName: newEvent.locationName,
      description: newEvent.description || ''
    };

    setEvents([...events, event]);
    setNewEvent({ title: '', date: '', time: '', locationName: '', description: '' });
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  // Mock function to simulate getting device compass heading
  const getCurrentHeading = () => {
    // In a real app, this would read deviceorientation
    setNewPoi({ ...newPoi, heading: Math.floor(Math.random() * 360) });
  };

  return (
    <div className="h-full w-full bg-slate-900 pt-8 px-4 pb-8 overflow-y-auto">
      <div className="flex justify-between items-start mb-8">
        <div>
            <h1 className="text-2xl font-bold text-white">College Admin Portal</h1>
            <p className="text-slate-400 text-sm">Manage your campus digital twin data.</p>
        </div>
        <button 
            onClick={onLogout}
            className="p-2 rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-colors flex items-center gap-2 text-xs font-bold"
        >
            <LogOut size={16} /> EXIT
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-slate-700">
        <button
          onClick={() => handleTabChange('pois')}
          className={`pb-2 px-4 text-sm font-medium transition-colors ${
            activeTab === 'pois' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          Locations (POIs)
        </button>
        <button
          onClick={() => handleTabChange('events')}
          className={`pb-2 px-4 text-sm font-medium transition-colors ${
            activeTab === 'events' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          Campus Events
        </button>
      </div>

      {activeTab === 'pois' ? (
        <div className="space-y-8 animate-in slide-in-from-right duration-300">
          
          {/* Add POI Form */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Plus size={18} className="text-cyan-400" /> Add New Location
            </h3>
            <form onSubmit={handleAddPoi} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Building Name</label>
                  <input
                    type="text"
                    value={newPoi.name}
                    onChange={e => setNewPoi({...newPoi, name: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                    placeholder="e.g. Science Hall"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Category</label>
                  <select
                    value={newPoi.category}
                    onChange={e => setNewPoi({...newPoi, category: e.target.value as any})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                  >
                    <option value="academic">Academic</option>
                    <option value="facility">Facility</option>
                    <option value="landmark">Landmark</option>
                    <option value="recreation">Recreation</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-slate-400 mb-1">Description</label>
                <textarea
                  value={newPoi.description}
                  onChange={e => setNewPoi({...newPoi, description: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none h-20 resize-none"
                  placeholder="Short description for AR view..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs text-slate-400 mb-1">Bearing/Heading (0-360°)</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            value={newPoi.heading}
                            onChange={e => setNewPoi({...newPoi, heading: Number(e.target.value)})}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                        />
                        <button type="button" onClick={getCurrentHeading} className="bg-slate-700 px-3 rounded-lg text-cyan-400 hover:bg-slate-600" title="Use current compass">
                            <Map size={16} />
                        </button>
                    </div>
                 </div>
                 <div>
                    <label className="block text-xs text-slate-400 mb-1">Est. Distance (m)</label>
                    <input
                        type="number"
                        value={newPoi.distance}
                        onChange={e => setNewPoi({...newPoi, distance: Number(e.target.value)})}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                    />
                 </div>
              </div>

              <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Save size={18} /> Save Location
              </button>
            </form>
          </div>

          {/* POI Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                      type="text" 
                      placeholder="Search by name or description..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                  />
              </div>
              <div className="relative min-w-[140px]">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <select 
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-8 py-2 text-white text-sm focus:border-cyan-500 outline-none appearance-none"
                  >
                      <option value="all">All Types</option>
                      <option value="academic">Academic</option>
                      <option value="facility">Facility</option>
                      <option value="landmark">Landmark</option>
                      <option value="recreation">Recreation</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-400"></div>
              </div>
          </div>

          {/* List POIs */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold flex items-center gap-2">
                Existing Locations 
                <span className="text-xs bg-slate-700 px-2 py-0.5 rounded-full text-slate-300">{filteredPois.length}</span>
                {pois.length !== filteredPois.length && (
                    <span className="text-xs text-slate-500 font-normal">(Filtered from {pois.length})</span>
                )}
            </h3>
            
            {filteredPois.length === 0 ? (
                <div className="text-center py-8 text-slate-500 bg-slate-800/30 rounded-lg border border-slate-800 border-dashed">
                    No locations match your search.
                </div>
            ) : (
                filteredPois.map(poi => (
                    <div key={poi.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700 flex justify-between items-center group">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-cyan-400">
                                <MapPin size={16} />
                            </div>
                            <div>
                                <div className="text-white font-medium text-sm">{poi.name}</div>
                                <div className="text-xs text-slate-400">{poi.category} • {poi.heading}°</div>
                            </div>
                        </div>
                        <button 
                            onClick={() => handleDeletePoi(poi.id)}
                            className="text-slate-500 hover:text-red-400 p-2 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))
            )}
          </div>

        </div>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-right duration-300">
          
          {/* Add Event Form */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Plus size={18} className="text-purple-400" /> Add New Event
            </h3>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Event Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-purple-500 outline-none"
                  placeholder="e.g. Job Fair"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Date</label>
                    <input
                      type="text"
                      value={newEvent.date}
                      onChange={e => setNewEvent({...newEvent, date: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-purple-500 outline-none"
                      placeholder="Today, Tomorrow..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Time</label>
                    <input
                      type="text"
                      value={newEvent.time}
                      onChange={e => setNewEvent({...newEvent, time: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-purple-500 outline-none"
                      placeholder="12:00 PM"
                    />
                  </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Location</label>
                <select
                    value={newEvent.locationName}
                    onChange={e => setNewEvent({...newEvent, locationName: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-purple-500 outline-none"
                >
                    <option value="">Select a location...</option>
                    {pois.map(p => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                </select>
              </div>
              
              <div>
                <label className="block text-xs text-slate-400 mb-1">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={e => setNewEvent({...newEvent, description: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-purple-500 outline-none h-20 resize-none"
                  placeholder="Event details..."
                />
              </div>

              <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Check size={18} /> Publish Event
              </button>
            </form>
          </div>

           {/* Event Search Bar */}
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                  type="text" 
                  placeholder="Search events by title or location..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-white text-sm focus:border-purple-500 outline-none"
              />
           </div>

           {/* List Events */}
           <div className="space-y-3">
            <h3 className="text-white font-semibold flex items-center gap-2">
                Upcoming Events 
                <span className="text-xs bg-slate-700 px-2 py-0.5 rounded-full text-slate-300">{filteredEvents.length}</span>
                {events.length !== filteredEvents.length && (
                    <span className="text-xs text-slate-500 font-normal">(Filtered from {events.length})</span>
                )}
            </h3>

            {filteredEvents.length === 0 ? (
                <div className="text-center py-8 text-slate-500 bg-slate-800/30 rounded-lg border border-slate-800 border-dashed">
                    No events match your search.
                </div>
            ) : (
                filteredEvents.map(event => (
                    <div key={event.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700 flex justify-between items-center group">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-purple-400">
                                <Calendar size={16} />
                            </div>
                            <div>
                                <div className="text-white font-medium text-sm">{event.title}</div>
                                <div className="text-xs text-slate-400">{event.date} @ {event.time} • {event.locationName}</div>
                            </div>
                        </div>
                        <button 
                            onClick={() => handleDeleteEvent(event.id)}
                            className="text-slate-500 hover:text-red-400 p-2 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))
            )}
          </div>

        </div>
      )}
    </div>
  );
};
