import React from 'react';
import { MOCK_INCIDENTS } from '../constants';
import { Icon } from '../components/Icon';

export const Directory: React.FC = () => {
  return (
    <div className="flex flex-col h-full w-full overflow-y-auto custom-scrollbar bg-background-darker">
      <div className="flex flex-col max-w-[1200px] w-full mx-auto p-4 md:p-10 lg:p-12 pb-20">
        
        {/* Page Heading */}
        <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">Urban Monsoon Directory</h1>
                <p className="text-white/60 text-base font-normal">Real-time civic infrastructure audit across urban nodes.</p>
            </div>
            <div className="flex gap-4 bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="flex flex-col items-end">
                    <span className="text-brick-red text-2xl font-bold">124</span>
                    <span className="text-white/40 text-xs uppercase tracking-widest font-bold">Critical</span>
                </div>
                <div className="w-px h-full bg-white/10"></div>
                <div className="flex flex-col items-end">
                    <span className="text-banyan-green text-2xl font-bold">856</span>
                    <span className="text-white/40 text-xs uppercase tracking-widest font-bold">Resolved</span>
                </div>
            </div>
        </div>

        {/* Floating Filter Panel */}
        <div className="bg-ash-grey rounded-xl border border-white/5 shadow-2xl flex flex-wrap gap-2 items-center mb-8 p-2 sticky top-0 z-20 backdrop-blur-md bg-opacity-90">
            <div className="px-4 py-1 text-white/50 text-xs font-bold uppercase tracking-tighter hidden md:block">Filters</div>
            <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary text-white px-4 text-sm font-medium shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                All Reports
            </button>
            <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 px-4 text-sm font-medium transition-colors border border-transparent hover:border-white/10">
                <Icon name="priority_high" className="text-brick-red text-[18px]" />
                <span className="hidden sm:inline">Critical Urgency</span>
            </button>
             <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 px-4 text-sm font-medium transition-colors border border-transparent hover:border-white/10">
                <span>Pending Review</span>
            </button>
             <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 px-4 text-sm font-medium transition-colors border border-transparent hover:border-white/10">
                 <Icon name="check_circle" className="text-banyan-green text-[18px]" />
                <span className="hidden sm:inline">Fixed (Green)</span>
            </button>
             <div className="hidden lg:block flex-1"></div>
            <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 px-4 text-sm font-medium transition-colors mr-2 ml-auto lg:ml-0">
                <span>Ward 12</span>
                <Icon name="keyboard_arrow_down" className="text-[16px]" />
            </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_INCIDENTS.map((item) => (
                <div 
                    key={item.id}
                    className={`flex flex-col rounded-xl overflow-hidden bg-stone shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300 border-b-4 ${item.severity === 'critical' || item.severity === 'major' ? 'border-brick-red' : 'border-banyan-green'}`}
                >
                    <div 
                        className="relative w-full aspect-video bg-center bg-no-repeat bg-cover group cursor-pointer"
                        style={{ backgroundImage: `url('${item.imageUrl}')` }}
                    >
                         <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                        <div className={`absolute top-3 left-3 text-white text-[10px] font-black uppercase px-2 py-1 rounded shadow-sm ${item.severity === 'critical' || item.severity === 'major' ? 'bg-brick-red' : 'bg-banyan-green'}`}>
                            {item.severity} {item.severity === 'fixed' ? 'Status' : 'Severity'}
                        </div>
                         <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-[#111827] text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                            {item.id}
                        </div>
                    </div>
                    
                    <div className="p-5 flex flex-col gap-3 flex-1">
                        <div>
                            <h3 className="text-[#111827] text-lg font-bold leading-tight line-clamp-1">{item.title}</h3>
                            <p className="text-[#111827]/60 text-sm font-medium">{item.location}</p>
                        </div>
                        <div className="flex items-center gap-2 text-[#111827]/40 text-xs font-medium">
                            <Icon name={item.severity === 'fixed' ? 'check_circle' : 'schedule'} className="text-[14px]" />
                            <span>{item.severity === 'fixed' ? `Resolved ${item.timeAgo}` : `Updated ${item.timeAgo}`}</span>
                        </div>
                        
                        <div className="mt-auto pt-4 border-t border-black/5 flex justify-between items-center">
                            <button className="text-primary text-sm font-bold hover:underline flex items-center gap-1 group/btn">
                                {item.severity === 'fixed' ? 'View History' : 'View Details'} 
                                <Icon name={item.severity === 'fixed' ? 'history' : 'arrow_forward'} className="text-[16px] group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                             <div className="flex gap-2">
                                <Icon name="share" className="text-[#111827]/30 cursor-pointer hover:text-primary transition-colors text-[20px]" />
                                {item.severity !== 'fixed' && <Icon name="map" className="text-[#111827]/30 cursor-pointer hover:text-primary transition-colors text-[20px]" />}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center py-10 mt-4">
            <button className="flex items-center gap-2 bg-ash-grey hover:bg-ash-grey/80 text-white px-8 py-3 rounded-lg font-bold border border-white/5 transition-all shadow-lg active:scale-95">
                <span>Load More Reports</span>
                <Icon name="expand_more" className="text-[20px]" />
            </button>
        </div>

         {/* Footer Stats Mini-Bar */}
        <footer className="mt-auto border-t border-white/5 pt-6">
            <div className="flex flex-wrap justify-between items-center gap-6">
                <div className="flex gap-8">
                    <div className="flex flex-col">
                        <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Global Status</p>
                        <p className="text-white text-sm font-medium">Active Monitoring (98.2% Node Uptime)</p>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Response Avg</p>
                        <p className="text-white text-sm font-medium">14.2 Hours</p>
                    </div>
                </div>
                <div className="text-white/30 text-xs">
                    © 2024 JanPath AI Civic Technologies • Urban Monsoon V2.1
                </div>
            </div>
        </footer>

      </div>
    </div>
  );
};