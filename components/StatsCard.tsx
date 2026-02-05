
import React from 'react';

interface StatsCardProps {
  label: string;
  value: number | string;
  colorClass: string;
  icon?: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({ label, value, colorClass, icon }) => {
  return (
    <div className="glass p-6 rounded-3xl relative overflow-hidden group transition-all duration-300 hover:neon-border-blue">
      {/* Decorative background element */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-150 duration-500 ${colorClass}`}></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${colorClass} bg-opacity-20 text-2xl shadow-inner`}>
          {icon}
        </div>
        <div className="flex flex-col items-end">
          <div className="h-1 w-12 bg-slate-700 rounded-full mb-1"></div>
          <div className="h-1 w-8 bg-slate-700 rounded-full"></div>
        </div>
      </div>
      
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{label}</p>
        <p className={`text-4xl font-extrabold mono ${colorClass.replace('bg-', 'text-')}`}>
          {typeof value === 'number' && value < 10 ? `0${value}` : value}
        </p>
      </div>
    </div>
  );
};
