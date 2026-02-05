
import React from 'react';
import { SlotState } from '../types';

interface SlotCardProps {
  id: number;
  isOccupied: boolean;
}

const CarIcon = ({ isOccupied }: { isOccupied: boolean }) => (
  <svg
    viewBox="0 0 120 70"
    className={`w-full max-w-[140px] transition-all duration-1000 ease-out ${
      isOccupied ? 'opacity-100 translate-y-0 scale-100' : 'opacity-10 -translate-y-4 scale-90 grayscale'
    }`}
    xmlns="http://www.w3.org/2000/svg"
  >
    {isOccupied && (
      <ellipse cx="60" cy="55" rx="40" ry="10" fill="#3b82f6" fillOpacity="0.2" className="blur-md" />
    )}
    <ellipse cx="60" cy="58" rx="35" ry="5" fill="black" fillOpacity="0.3" />
    <g className={isOccupied ? 'fill-slate-200' : 'fill-none stroke-slate-600'}>
      <path d="M20 45 L15 40 Q10 35 15 30 L30 15 Q40 5 60 5 L80 15 Q95 15 105 25 L110 45 L20 45 Z" 
            className="transition-colors duration-500" 
            fill={isOccupied ? '#1e293b' : 'none'}
            stroke={isOccupied ? '#334155' : 'currentColor'}
            strokeWidth="1.5" />
      {isOccupied && (
        <>
          <path d="M35 18 L55 18 L55 35 L28 35 Z" fill="#64748b" fillOpacity="0.6" />
          <path d="M62 18 L80 18 L90 35 L62 35 Z" fill="#64748b" fillOpacity="0.6" />
          <circle cx="15" cy="38" r="3" fill="#fbbf24" className="animate-pulse" />
          <rect x="108" y="35" width="2" height="6" fill="#ef4444" />
        </>
      )}
    </g>
    <circle cx="35" cy="45" r="7" fill="#0f172a" stroke="#334155" strokeWidth="2" />
    <circle cx="85" cy="45" r="7" fill="#0f172a" stroke="#334155" strokeWidth="2" />
  </svg>
);

export const SlotCard: React.FC<SlotCardProps> = ({ id, isOccupied }) => {
  const status = isOccupied ? SlotState.OCCUPIED : SlotState.EMPTY;
  
  return (
    <div className={`relative glass overflow-hidden group transition-all duration-500 rounded-[2rem] border-2 shadow-2xl ${
      isOccupied ? 'neon-border-blue' : 'border-slate-800'
    } p-8 flex flex-col items-center justify-center min-h-[260px]`}>
      
      <div className="absolute inset-x-8 top-12 bottom-12 border-x-4 border-slate-700/30 pointer-events-none"></div>
      
      <div className="absolute top-6 left-6 flex flex-col">
        <span className="mono text-[8px] font-bold text-slate-500 uppercase tracking-widest">Sensor.A{id}</span>
        <span className={`mono text-[9px] font-black ${isOccupied ? 'text-blue-400' : 'text-slate-600'}`}>
          {isOccupied ? 'SIGNAL: HIGH' : 'SIGNAL: LOW'}
        </span>
      </div>

      <div className="mb-8 z-0 w-full flex justify-center">
        <CarIcon isOccupied={isOccupied} />
        {!isOccupied && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
             <span className="mono text-6xl font-black text-slate-400">P</span>
          </div>
        )}
      </div>
      
      <div className="text-center z-10 w-full">
        <h3 className="mono text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-2">BAY_0{id}</h3>
        <div className={`inline-block px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 shadow-lg ${
          isOccupied 
            ? 'bg-blue-600 text-white shadow-blue-500/20' 
            : 'bg-slate-800 text-slate-400 border border-slate-700'
        }`}>
          {status}
        </div>
      </div>
    </div>
  );
};
