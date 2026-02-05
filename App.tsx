
import React, { useState, useEffect, useCallback } from 'react';
import { ParkingStatus } from './types';
import { fetchParkingData, parseHardwareString } from './services/apiService';
import { StatsCard } from './components/StatsCard';
import { SlotCard } from './components/SlotCard';

const App: React.FC = () => {
  const [data, setData] = useState<ParkingStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRaw, setLastRaw] = useState<string>('');

  // The central update logic
  const handleNewData = useCallback((raw: string) => {
    try {
      setLastRaw(raw);
      const parsed = parseHardwareString(raw);
      setData(parsed);
      setError(null);
      setLoading(false);
    } catch (err) {
      console.error("Parse Error", err);
      setError("Incompatible Hardware Payload");
    }
  }, []);

  useEffect(() => {
    // 1. Expose the update function to the window for hardware "push" integration
    (window as any).updateParkingStatus = (dataString: string) => {
      handleNewData(dataString);
    };

    // 2. Initial attempt to pull from a potential local /status endpoint
    const initFetch = async () => {
      try {
        const result = await fetchParkingData('/status');
        setData(result);
        setLoading(false);
      } catch (err) {
        // Silent failure on init fetch if no server is present yet
        console.log("Waiting for hardware push...");
        // If nothing is found in 3 seconds, we stop the loading spinner to show the dashboard
        setTimeout(() => setLoading(false), 3000);
      }
    };

    initFetch();

    return () => {
      delete (window as any).updateParkingStatus;
    };
  }, [handleNewData]);

  if (loading && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
             <div className="w-20 h-20 border-2 border-blue-500/20 rounded-full animate-ping absolute inset-0"></div>
             <div className="w-20 h-20 border-t-2 border-blue-500 rounded-full animate-spin"></div>
          </div>
          <div className="text-center">
            <h2 className="mono text-xl font-bold tracking-tighter text-blue-400">AWAITING_UPLINK</h2>
            <p className="mono text-[10px] text-slate-500 mt-2 uppercase">Listening for POST on Endpoint...</p>
          </div>
        </div>
      </div>
    );
  }

  const isFull = data && data.total > 0 ? data.occupied >= data.total : false;

  return (
    <div className="min-h-screen pb-20">
      <header className="glass border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <span className="text-xl">🛰️</span>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
                SMART<span className="text-blue-500">PARK</span>
                <span className="text-[10px] opacity-40 font-mono tracking-widest">REALTIME_RECEIVER</span>
              </h1>
              <div className="flex items-center gap-2">
                 <div className={`h-1.5 w-1.5 rounded-full ${data ? 'bg-green-500' : 'bg-yellow-500'} animate-pulse`}></div>
                 <p className="mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                    {data ? 'System Active' : 'Connecting...'}
                 </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
             <div className={`px-5 py-2 rounded-2xl border-2 transition-all duration-700 flex items-center gap-3 ${
                isFull ? 'border-red-500 bg-red-500/10 text-red-500' : 'border-green-500/30 bg-green-500/10 text-green-400'
              }`}>
                <span className="text-xs font-black uppercase tracking-[0.15em]">{isFull ? 'Zone Full' : 'Available'}</span>
              </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-12">
        {error && (
          <div className="mb-8 glass border-red-500/50 text-red-400 p-4 rounded-2xl flex items-center gap-4 animate-pulse">
            <span className="text-2xl">⚠️</span>
            <div className="mono">
              <p className="text-xs font-black uppercase">Hardware Sync Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {!data ? (
           <section className="glass p-12 rounded-[3rem] text-center border-dashed border-white/10">
              <h2 className="text-2xl font-bold text-slate-400 mb-4">No Hardware Data Received</h2>
              <p className="mono text-xs text-slate-500 uppercase max-w-md mx-auto leading-relaxed">
                The dashboard is ready. Please send a data string to the endpoint in the format:<br/>
                <span className="text-blue-400">total=3&occupied=2&slot1=1&slot2=0&slot3=1</span>
              </p>
           </section>
        ) : (
          <>
            <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <StatsCard label="Capacity" value={data.total} colorClass="bg-blue-500" icon="🔋" />
              <StatsCard label="Occupied" value={data.occupied} colorClass="bg-indigo-500" icon="📡" />
              <StatsCard label="Free" value={data.free} colorClass="bg-emerald-500" icon="🔓" />
              <div className="glass p-6 rounded-3xl flex flex-col justify-center border-blue-500/20">
                 <p className="mono text-[9px] text-slate-500 uppercase font-black mb-1">Density Index</p>
                 <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000" 
                      style={{ width: `${(data.occupied / (data.total || 1)) * 100}%` }}
                    ></div>
                 </div>
              </div>
            </section>

            <section className="mb-20">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-8 w-1 bg-blue-500 rounded-full"></div>
                <div>
                  <h2 className="text-2xl font-black text-slate-200 uppercase tracking-tight">Zone Alpha</h2>
                  <p className="mono text-[10px] text-slate-500 uppercase">Live Spatial Occupancy Matrix</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.slots.map(slot => (
                  <SlotCard 
                    key={slot.id} 
                    id={slot.id} 
                    isOccupied={slot.isOccupied} 
                  />
                ))}
              </div>
            </section>
          </>
        )}

        <footer className="glass p-8 rounded-[3rem] border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-60 hover:opacity-100 transition-opacity">
           <div className="flex flex-col">
              <span className="mono text-[9px] text-slate-500 uppercase mb-2 font-bold tracking-[0.2em]">Raw Hardware Stream</span>
              <div className="mono text-[10px] bg-black/40 px-4 py-2 rounded-lg border border-white/5 text-blue-300">
                {lastRaw || 'Awaiting transmission...'}
              </div>
           </div>
           
           <div className="flex flex-col items-center md:items-end">
              <p className="mono text-[10px] text-slate-500 uppercase mb-1">Last Update Received</p>
              <span className="mono text-xl font-black text-slate-200">{data?.lastUpdated || '--:--:--'}</span>
           </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
