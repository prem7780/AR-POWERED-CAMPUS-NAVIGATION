import React, { useState, useEffect, useMemo } from 'react';
import { Compass, Scan, Zap, Crosshair, Building, Navigation as NavIcon } from 'lucide-react';
import { POI } from '../types';

interface ArOverlayProps {
  onScan: () => void;
  isScanning: boolean;
  nearbyPOIs: POI[];
  activeDestination: string | null;
  onStartIndoorNav: (start: string, end: string) => void;
}

export const ArOverlay: React.FC<ArOverlayProps> = ({ onScan, isScanning, nearbyPOIs, activeDestination, onStartIndoorNav }) => {
  const [heading, setHeading] = useState(0);
  const [pitch, setPitch] = useState(90); // Default to upright
  const [indoorMode, setIndoorMode] = useState(false);
  const [indoorQuery, setIndoorQuery] = useState('');
  
  const FOV = 60; // Horizontal Field of View (degrees)
  const VERTICAL_FOV = 80;

  useEffect(() => {
    const handleOrientation = (event: any) => {
        let newHeading = heading;
        let newPitch = pitch;

        // Compass Heading
        if (event.webkitCompassHeading) {
            // iOS
            newHeading = event.webkitCompassHeading;
        } else if (event.alpha !== null) {
            // Android (approximate)
            newHeading = 360 - event.alpha;
        }

        // Pitch (Beta) - Upright is 90 degrees on most devices
        if (event.beta !== null) {
             // Clamping pitch to avoid flipping at extreme angles
             newPitch = Math.max(0, Math.min(180, event.beta));
        }

        setHeading(newHeading);
        setPitch(newPitch);
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const handleIndoorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (indoorQuery.trim()) {
        onStartIndoorNav('Main Entrance', indoorQuery);
        setIndoorQuery('');
    }
  };

  // Helper to calculate shortest angular difference (-180 to 180)
  const getAngleDiff = (target: number, current: number) => {
      let diff = target - current;
      while (diff < -180) diff += 360;
      while (diff > 180) diff -= 360;
      return diff;
  };

  // Process POIs for rendering
  const arPoints = useMemo(() => {
      // 1. Calculate raw screen positions
      const visiblePoints = nearbyPOIs.map(poi => {
          if (poi.heading === undefined) return null;
          
          const bearingDiff = getAngleDiff(poi.heading, heading);
          const isVisible = Math.abs(bearingDiff) < (FOV / 2 + 15); // Extended margin for edge hints
          
          // Horizontal Position (%)
          const xPos = 50 + (bearingDiff / (FOV / 2)) * 50;

          // Vertical Position (%) based on pitch
          const pitchDiff = pitch - 90;
          const yPos = 50 - (pitchDiff / (VERTICAL_FOV / 2)) * 50;
          
          // Dynamic Scale/Opacity based on distance
          const dist = poi.distance || 0;
          // Non-linear scaling: 1.0 at 0m, ~0.6 at 500m
          const scale = Math.max(0.5, 1.1 / (1 + dist / 800)); 
          const opacity = Math.max(0.6, 1 - (dist / 1200));

          return { 
              ...poi, 
              bearingDiff, 
              isVisible, 
              xPos, 
              yPos, // The "True" AR position
              scale,
              opacity 
          };
      }).filter(Boolean) as (POI & { bearingDiff: number, isVisible: boolean, xPos: number, yPos: number, scale: number, opacity: number })[];

      // 2. Sort by distance (closest first) to prioritize their position
      visiblePoints.sort((a, b) => (a.distance || 0) - (b.distance || 0));

      // 3. Collision Detection & Stacking
      // We'll adjust the 'y' position of labels to avoid overlap, 
      // while keeping the anchor dot at the true 'y'.
      const placedBoxes: { x: number, y: number, w: number, h: number }[] = [];
      const LABEL_WIDTH = 22; // Estimated width in %
      const LABEL_HEIGHT = 14; // Estimated height in %

      return visiblePoints.map(point => {
          if (!point.isVisible) return { ...point, labelY: point.yPos };

          let adjustedY = point.yPos;
          
          // Check collision with already placed (closer) items
          // If collision, move this label UP to stack it
          let attempts = 0;
          let hasOverlap = true;

          while(hasOverlap && attempts < 8) {
              hasOverlap = false;
              for (const box of placedBoxes) {
                  const dx = Math.abs(point.xPos - box.x);
                  const dy = Math.abs(adjustedY - box.y);
                  
                  // If overlapping
                  if (dx < (LABEL_WIDTH * 0.9) && dy < (LABEL_HEIGHT * 0.8)) {
                      hasOverlap = true;
                      // Stack upwards
                      adjustedY = box.y - LABEL_HEIGHT * 0.6;
                      break;
                  }
              }
              if (hasOverlap) attempts++;
          }

          // Keep within screen bounds (roughly)
          if (adjustedY < 5) adjustedY = 5;

          placedBoxes.push({ x: point.xPos, y: adjustedY, w: LABEL_WIDTH, h: LABEL_HEIGHT });

          return { ...point, labelY: adjustedY };
      });
  }, [nearbyPOIs, heading, pitch, FOV]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 pb-24 overflow-hidden">
      {/* Top HUD */}
      <div className="flex justify-between items-start pt-2 pointer-events-auto">
        <div className="glass-panel px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-mono text-cyan-300">
            <Compass size={14} className={isScanning ? "animate-spin" : ""} style={{ transform: `rotate(${-heading}deg)` }} />
            <span>{Math.round(heading)}°</span>
        </div>
        
        {/* Mini Radar */}
        <div className="w-24 h-24 rounded-full glass-panel relative flex items-center justify-center opacity-80 border border-cyan-500/30">
            <div className="absolute w-full h-full rounded-full bg-[radial-gradient(circle,_rgba(6,182,212,0.1)_0%,_transparent_70%)]"></div>
            <div className="absolute w-full h-full rounded-full border border-cyan-500/10"></div>
            <div className="absolute w-1 h-2 bg-cyan-400 top-0 left-1/2 -translate-x-1/2 rounded-full"></div> 
            <div className="w-2 h-2 bg-white rounded-full z-10 shadow-[0_0_5px_white]"></div>
            
            <div 
                className="absolute w-full h-full rounded-full origin-center transition-transform duration-100"
                style={{ 
                    background: `conic-gradient(from -${FOV/2}deg at 50% 50%, rgba(34, 211, 238, 0.2) 0deg, transparent ${FOV}deg)`,
                    transform: `rotate(${heading}deg)`
                }}
            />

            {nearbyPOIs.map(poi => {
                const isTarget = poi.name === activeDestination;
                const rad = ((poi.heading || 0) - 90) * (Math.PI / 180);
                const r = Math.min((poi.distance || 0) / 400 * 45, 45);
                const x = 50 + r * Math.cos(rad);
                const y = 50 + r * Math.sin(rad);

                return (
                    <div 
                        key={poi.id}
                        className={`absolute w-1.5 h-1.5 rounded-full ${isTarget ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'}`}
                        style={{ left: `${x}%`, top: `${y}%` }}
                    />
                );
            })}
        </div>

        <button 
            onClick={() => setIndoorMode(!indoorMode)}
            className={`px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold font-mono transition-all border ${
                indoorMode 
                ? 'bg-purple-900/80 border-purple-500 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
                : 'glass-panel border-white/10 text-gray-400'
            }`}
        >
            <Building size={14} />
            <span>INDOOR</span>
        </button>
      </div>

      {/* Indoor Search Bar */}
      {indoorMode && (
          <div className="absolute top-20 left-4 right-4 pointer-events-auto animate-in fade-in slide-in-from-top-4 z-20">
              <form onSubmit={handleIndoorSubmit} className="relative">
                  <input 
                    type="text" 
                    placeholder="Search room (e.g. Lab 304)..."
                    value={indoorQuery}
                    onChange={(e) => setIndoorQuery(e.target.value)}
                    className="w-full bg-black/60 backdrop-blur-xl border border-purple-500/50 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 shadow-lg"
                  />
                  <NavIcon size={16} className="absolute left-3.5 top-3.5 text-purple-400" />
                  <button type="submit" className="absolute right-2 top-2 bg-purple-600 hover:bg-purple-500 text-white text-xs px-3 py-1.5 rounded-lg font-medium">
                      GO
                  </button>
              </form>
          </div>
      )}

      {/* Center Reticle */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center opacity-70 pointer-events-none">
        <Crosshair size={48} className={indoorMode ? "text-purple-400/40" : "text-white/40"} />
        <div className={`absolute w-64 h-64 border rounded-full border-dashed animate-spin-slow ${indoorMode ? "border-purple-500/20" : "border-white/10"}`} style={{ animationDuration: '10s' }}/>
        {isScanning && (
            <div className="absolute w-80 h-1 bg-cyan-400/50 blur-sm scanner-line" />
        )}
      </div>

      {/* AR Markers in View */}
      {!indoorMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {arPoints.map((poi) => {
                // If heavily out of view, don't render DOM
                if (Math.abs(poi.bearingDiff) > 80) return null;

                const isTarget = poi.name === activeDestination;
                const isVisibleInFOV = Math.abs(poi.bearingDiff) < (FOV / 2 + 5);
                
                // If visible in FOV, render full card. If just outside, render arrow hint (handled later).
                if (!isVisibleInFOV) return null;

                // Position styles
                // We render the wrapper at the "Collision Adjusted" Y position for the label
                // But we draw a line to the "True" Y position
                
                // Vertical separation between label and anchor
                const anchorOffset = (poi.yPos - (poi.labelY || poi.yPos)) * 4; // Approx pixel multiplier for % diff
                
                return (
                    <div 
                        key={poi.id}
                        className="absolute flex flex-col items-center justify-center transition-all duration-300 ease-out origin-center"
                        style={{ 
                            left: `${poi.xPos}%`, 
                            top: `${poi.labelY}%`, 
                            transform: `translate(-50%, -50%) scale(${poi.scale})`,
                            opacity: poi.opacity,
                            zIndex: Math.floor(1000 - (poi.distance || 0))
                        }}
                    >
                         {/* Connection Line (if stacked) */}
                         {anchorOffset > 5 && (
                             <div 
                                className={`absolute bottom-0 w-0.5 ${isTarget ? 'bg-emerald-500' : 'bg-cyan-500/30'}`}
                                style={{ 
                                    height: `${anchorOffset}vh`, // Use vh for responsive length
                                    transform: `translateY(100%)`
                                }} 
                             />
                         )}

                         {/* Label Card */}
                         <div className={`
                            relative px-4 py-2.5 rounded-xl backdrop-blur-md border flex items-center gap-3 shadow-2xl
                            animate-in fade-in zoom-in duration-500
                            ${isTarget 
                                ? 'bg-emerald-950/80 border-emerald-400/80 text-emerald-50 shadow-[0_0_30px_rgba(16,185,129,0.3)]' 
                                : 'bg-slate-950/70 border-cyan-500/40 text-cyan-50'
                            }
                        `}>
                            {/* Icon Box */}
                            <div className={`
                                w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                                ${isTarget ? 'bg-emerald-500 text-black' : 'bg-white/10 text-cyan-300'}
                            `}>
                                {(poi.distance || 0) < 100 ? <Zap size={16} fill="currentColor" /> : <span className="text-[10px] font-bold">{Math.round(poi.distance || 0)}m</span>}
                            </div>

                            {/* Text */}
                            <div className="flex flex-col min-w-[80px]">
                                <span className="text-sm font-bold whitespace-nowrap leading-none mb-1">{poi.name}</span>
                                <span className="text-[10px] opacity-70 uppercase tracking-widest leading-none">{poi.category}</span>
                            </div>

                            {/* Ping for Target */}
                            {isTarget && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                                </span>
                            )}
                        </div>
                        
                        {/* Anchor Dot at True Position (relative to Label) */}
                        <div 
                            className={`absolute w-2 h-2 rounded-full ${isTarget ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-white shadow-[0_0_5px_white]'}`}
                            style={{ 
                                transform: `translateY(${anchorOffset}vh)` // Move dot down to true position
                            }}
                        />
                    </div>
                );
            })}
            
            {/* Off-screen Indicators */}
            {arPoints.map(poi => {
                 const isVisible = Math.abs(poi.bearingDiff) < (FOV / 2 + 5);
                 if (isVisible) return null;
                 
                 const isTarget = poi.name === activeDestination;
                 if (!isTarget && !poi.category) return null; // Only show significant items or target

                 const isLeft = poi.bearingDiff < 0;
                 return (
                     <div 
                        key={`offscreen-${poi.id}`}
                        className={`absolute top-1/2 ${isLeft ? 'left-4' : 'right-4'} -translate-y-1/2 flex flex-col items-center animate-pulse z-20`}
                     >
                         <div className={`p-3 rounded-full border-2 ${isTarget ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-cyan-900/50 border-cyan-500/50 text-cyan-400'}`}>
                             {isLeft ? <NavIcon className="rotate-[-90deg]" size={20} /> : <NavIcon className="rotate-90deg" size={20} />}
                         </div>
                         <div className="mt-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white border border-white/10">
                            {poi.distance}m
                         </div>
                     </div>
                 )
            })}
        </div>
      )}

      {/* Action Button */}
      <div className="absolute bottom-28 left-0 right-0 flex justify-center pointer-events-auto">
        <button
            onClick={onScan}
            disabled={isScanning || indoorMode}
            className={`
                relative group flex items-center justify-center w-20 h-20 rounded-full 
                border-2 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)]
                ${isScanning 
                    ? 'border-cyan-600 bg-cyan-900/20 cursor-wait' 
                    : indoorMode
                        ? 'opacity-0 scale-0'
                        : 'border-white bg-white/10 hover:bg-white/20 active:scale-95'
                }
            `}
        >
            <div className={`
                absolute inset-1 rounded-full border border-dashed border-white/50
                ${isScanning ? 'animate-spin' : ''}
            `} />
            <Scan 
                size={32} 
                className={`transition-colors ${isScanning ? 'text-cyan-400' : 'text-white'}`} 
            />
            {!isScanning && (
                <span className="absolute -bottom-8 text-xs font-medium text-white/80 tracking-widest bg-black/60 backdrop-blur px-2 py-0.5 rounded border border-white/10">
                    IDENTIFY
                </span>
            )}
        </button>
      </div>
    </div>
  );
};