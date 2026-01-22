import React from 'react';
import { Icon } from '../components/Icon';
import { Map } from '../components/Map';
import { MOCK_INCIDENTS, MOCK_ROUTE } from '../constants';

export const Navigator: React.FC = () => {
  return (
    <div className="relative w-full h-full flex">
      {/* Background Map Layer */}
      <div className="absolute inset-0 z-0">
        <Map 
            center={[19.04, 72.84]} 
            zoom={12} 
            incidents={MOCK_INCIDENTS}
            route={MOCK_ROUTE}
          />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111621]/90 via-[#111621]/20 to-transparent pointer-events-none"></div>
      </div>

      {/* Sidebar Panel */}
      <aside className="relative z-10 w-full sm:w-[420px] m-0 sm:m-6 bg-stone sm:rounded-xl shadow-2xl flex flex-col overflow-hidden h-full sm:h-auto border-r sm:border border-white/10">
         <div className="p-6 flex flex-col gap-6 shrink-0">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-slate-charcoal text-2xl font-bold font-display">Navigator</h1>
                    <p className="text-ash-grey/60 text-xs font-medium uppercase tracking-widest">Urban Monsoon Theme</p>
                </div>
                <div className="bg-primary/10 p-2 rounded-lg">
                    <Icon name="navigation" className="text-primary text-2xl" filled />
                </div>
            </div>

            {/* Input Fields */}
            <div className="flex flex-col gap-4">
                <div className="relative group">
                    <label className="block text-ash-grey text-xs font-bold mb-1 ml-1 uppercase group-focus-within:text-primary transition-colors">Starting From</label>
                    <div className="flex items-center bg-white border border-ash-grey/10 rounded-lg px-4 py-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 transition-all">
                        <Icon name="my_location" className="text-ash-grey/40 mr-3 text-lg" />
                        <input className="w-full bg-transparent border-none p-0 text-slate-charcoal placeholder:text-ash-grey/40 focus:ring-0 text-sm font-medium" placeholder="Your location" type="text" defaultValue="Bandra West, Mumbai"/>
                    </div>
                </div>
                <div className="relative group">
                    <label className="block text-ash-grey text-xs font-bold mb-1 ml-1 uppercase group-focus-within:text-primary transition-colors">Destination</label>
                    <div className="flex items-center bg-white border border-ash-grey/10 rounded-lg px-4 py-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 transition-all shadow-sm">
                        <Icon name="location_on" className="text-primary mr-3 text-lg" filled />
                        <input className="w-full bg-transparent border-none p-0 text-slate-charcoal placeholder:text-ash-grey/40 focus:ring-0 text-sm font-medium" placeholder="Enter destination..." type="text" defaultValue="Nariman Point Business District"/>
                    </div>
                </div>
            </div>

            {/* Chips */}
            <div>
                <p className="text-ash-grey text-xs font-bold mb-3 uppercase">Route Preferences</p>
                <div className="flex gap-2 flex-wrap">
                    <div className="flex h-9 items-center gap-2 rounded-full bg-primary text-white pl-3 pr-4 cursor-pointer shadow-md hover:bg-primary-dark transition-colors">
                        <Icon name="verified" className="text-[18px]" filled />
                        <span className="text-xs font-semibold">Smoothness Priority</span>
                    </div>
                    <div className="flex h-9 items-center gap-2 rounded-full bg-ash-grey/10 text-slate-charcoal pl-3 pr-4 hover:bg-ash-grey/20 cursor-pointer transition-colors border border-transparent hover:border-ash-grey/20">
                        <Icon name="bolt" className="text-[18px]" filled />
                        <span className="text-xs font-medium">Fastest</span>
                    </div>
                    <div className="flex h-9 items-center gap-2 rounded-full bg-ash-grey/10 text-slate-charcoal pl-3 pr-4 hover:bg-ash-grey/20 cursor-pointer transition-colors border border-transparent hover:border-ash-grey/20">
                        <Icon name="water_drop" className="text-[18px]" filled />
                        <span className="text-xs font-medium">Avoid Floods</span>
                    </div>
                </div>
            </div>

            {/* AI Insight Card */}
            <div className="bg-slate-charcoal rounded-xl p-4 text-white shadow-lg relative overflow-hidden group border border-white/5">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full -mr-10 -mt-10 blur-2xl group-hover:bg-primary/30 transition-colors duration-500"></div>
                <div className="relative z-10 flex items-start gap-4">
                    <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                        <Icon name="psychology" className="text-primary" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-sm">AI Route Recommendation</h4>
                            <span className="bg-banyan-green text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm">98% OPTIMAL</span>
                        </div>
                        <p className="text-white/60 text-xs leading-relaxed">We've identified a 12.4km path via Sea Link that bypasses 14 active potholes and 2 waterlogged zones reported in the last hour.</p>
                    </div>
                </div>
            </div>
         </div>

         {/* Route Details */}
         <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-6 bg-stone">
            <div className="border-t border-ash-grey/10 pt-4 flex flex-col gap-4">
                <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-ash-grey/5 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded bg-primary/10 flex items-center justify-center">
                            <Icon name="timer" className="text-primary text-sm" />
                        </div>
                        <div>
                            <p className="text-ash-grey/50 text-[10px] uppercase font-bold tracking-tighter">Est. Time</p>
                            <p className="text-slate-charcoal font-bold text-sm">34 Mins</p>
                        </div>
                    </div>
                    <div className="w-px h-8 bg-ash-grey/10"></div>
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded bg-banyan-green/10 flex items-center justify-center">
                            <Icon name="vibration" className="text-banyan-green text-sm" />
                        </div>
                        <div>
                            <p className="text-ash-grey/50 text-[10px] uppercase font-bold tracking-tighter">Smoothness</p>
                            <p className="text-banyan-green font-bold text-sm">Excellent</p>
                        </div>
                    </div>
                </div>
                <button className="w-full py-4 bg-primary hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98]">
                    <Icon name="directions" className="text-xl" />
                    <span>Start Navigation</span>
                </button>
            </div>
         </div>
      </aside>

      {/* Map Interactive Elements (Only visible on larger screens) */}
      <div className="hidden sm:block absolute inset-0 pointer-events-none z-10">
          {/* Legend Panel */}
          <div className="absolute bottom-16 right-8 bg-slate-charcoal/90 backdrop-blur-md p-4 rounded-xl border border-ash-grey/30 shadow-2xl min-w-[200px] pointer-events-auto">
             <h5 className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-3">Live Road Legend</h5>
             <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <div className="size-3 rounded-full bg-primary shadow-[0_0_10px_#2563e9]"></div>
                    <span className="text-xs text-white/80 font-medium">Recommended Path</span>
                </div>
                 <div className="flex items-center gap-3">
                    <div className="size-3 rounded-full bg-banyan-green shadow-[0_0_10px_#15803D]"></div>
                    <span className="text-xs text-white/80 font-medium">Smooth Surface</span>
                </div>
                 <div className="flex items-center gap-3">
                    <div className="size-3 rounded-full bg-forest-teal"></div>
                    <span className="text-xs text-white/80 font-medium">Active Markers</span>
                </div>
                 <div className="flex items-center gap-3">
                    <div className="size-3 rounded-full bg-brick-red animate-pulse"></div>
                    <span className="text-xs text-white/80 font-medium">Heavy Potholes</span>
                </div>
             </div>
          </div>

          {/* View Controls */}
          <div className="absolute bottom-16 right-64 flex flex-col gap-1 pointer-events-auto shadow-xl rounded-lg overflow-hidden">
                <button className="bg-ash-grey/90 hover:bg-ash-grey text-white p-3 transition-colors border-b border-white/5">
                    <Icon name="add" />
                </button>
                <button className="bg-ash-grey/90 hover:bg-ash-grey text-white p-3 transition-colors border-b border-white/5">
                    <Icon name="remove" />
                </button>
                 <button className="bg-ash-grey/90 hover:bg-ash-grey text-white p-3 transition-colors">
                    <Icon name="near_me" />
                </button>
          </div>

          {/* Rain Radar Toggle */}
          <div className="absolute top-6 right-8 pointer-events-auto">
             <div className="flex items-center gap-2 bg-slate-charcoal/80 backdrop-blur-md p-2 rounded-full border border-ash-grey/30 shadow-xl">
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-forest-teal text-white text-xs font-bold shadow-lg hover:bg-forest-teal/90 transition-colors">
                    <Icon name="cloud" className="text-sm" />
                    <span>Rain Radar On</span>
                </button>
                <button className="size-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors">
                    <Icon name="layers" className="text-sm" />
                </button>
             </div>
          </div>

          {/* Floating Marker Card */}
          <div className="absolute top-[30%] left-[60%] z-20 group pointer-events-auto">
            <div className="bg-white rounded-lg p-3 shadow-2xl relative transform -translate-x-1/2 -translate-y-full mb-3 after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-white animate-in fade-in zoom-in duration-300">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-banyan-green/10 flex flex-col items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-banyan-green leading-none">VIBE</span>
                        <span className="text-sm font-bold text-banyan-green">0.2</span>
                    </div>
                    <div>
                        <p className="text-slate-charcoal font-bold text-xs">Worli Sea Face</p>
                        <p className="text-ash-grey/60 text-[10px]">Freshly resurfaced: 2 days ago</p>
                    </div>
                </div>
            </div>
            <div className="size-4 bg-primary rounded-full border-4 border-white shadow-lg shadow-primary/50 relative -translate-x-1/2">
                 <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75"></div>
            </div>
        </div>

      </div>

      {/* Footer Ticker */}
      <footer className="absolute bottom-0 left-0 right-0 bg-slate-charcoal border-t border-ash-grey/30 px-6 py-2 z-50 flex items-center justify-between text-[10px] font-medium tracking-widest text-white/50">
        <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span>SYSTEM STATUS: OPERATIONAL</span>
            </div>
             <div className="hidden sm:flex items-center gap-2">
                 <Icon name="sensors" className="text-[14px]" />
                <span>CONNECTED NODES: 4,892</span>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <p className="hidden sm:block">LAST DATA SYNC: 2 MINS AGO</p>
            <p className="text-primary font-bold">MUMBAI METRO REGION</p>
        </div>
      </footer>
    </div>
  );
};