import React from 'react';
import { Icon } from '../components/Icon';
import { Map } from '../components/Map';
import { MOCK_INCIDENTS } from '../constants';

export const Dashboard: React.FC = () => {
  const recentIncidents = MOCK_INCIDENTS.filter(i => ['critical', 'major'].includes(i.severity)).slice(0, 2);

  return (
    <div className="relative w-full h-full bg-[#111827] overflow-hidden">
      {/* Interactive Map Layer */}
      <div className="absolute inset-0 z-0">
          <Map 
            center={[19.0760, 72.8777]} 
            zoom={12} 
            incidents={MOCK_INCIDENTS} 
          />
      </div>

      {/* Floating KPI Panels */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-4 max-w-sm w-full sm:w-[360px]">
        {/* Stats Panel */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-background-light p-4 rounded-xl shadow-2xl border border-gray-200/50 backdrop-blur-sm">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Potholes</p>
            <div className="flex items-end justify-between mt-1">
              <span className="text-3xl font-bold text-background-dark tracking-tight">1,284</span>
              <span className="text-brick-red text-xs font-bold bg-brick-red/10 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                <Icon name="trending_up" className="text-sm" /> 12%
              </span>
            </div>
          </div>
          <div className="bg-background-light p-4 rounded-xl shadow-2xl border border-gray-200/50 backdrop-blur-sm">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Critical Zones</p>
            <div className="flex items-end justify-between mt-1">
              <span className="text-3xl font-bold text-background-dark tracking-tight">42</span>
              <span className="text-amber-clay text-xs font-bold bg-amber-clay/10 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                <Icon name="warning" className="text-sm" /> 5
              </span>
            </div>
          </div>
        </div>

        {/* Severity Filters */}
        <div className="bg-background-light p-2 rounded-xl shadow-2xl border border-gray-200/50 backdrop-blur-sm flex gap-2 overflow-x-auto no-scrollbar">
          <button className="flex-1 whitespace-nowrap px-3 py-2 bg-background-dark text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95">
            <span className="w-2 h-2 rounded-full bg-brick-red"></span> Critical
          </button>
          <button className="flex-1 whitespace-nowrap px-3 py-2 bg-white text-background-dark/60 border border-gray-200 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
            <span className="w-2 h-2 rounded-full bg-amber-clay"></span> Major
          </button>
          <button className="flex-1 whitespace-nowrap px-3 py-2 bg-white text-background-dark/60 border border-gray-200 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
            <span className="w-2 h-2 rounded-full bg-forest-teal"></span> Minor
          </button>
        </div>

        {/* Live Incident Feed Panel */}
        <div className="bg-background-light rounded-xl shadow-2xl border border-gray-200/50 backdrop-blur-sm flex flex-col max-h-[calc(100vh-320px)] sm:max-h-[400px]">
          <div className="p-4 border-b border-gray-200/50 flex items-center justify-between bg-white/50 rounded-t-xl">
            <h3 className="text-sm font-bold text-background-dark">Live Incident Feed</h3>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-forest-teal">
              <span className="w-1.5 h-1.5 bg-forest-teal rounded-full animate-pulse"></span> SYNCED
            </span>
          </div>
          <div className="overflow-y-auto p-2 flex flex-col gap-2 custom-scrollbar">
            {recentIncidents.map((incident) => (
              <div key={incident.id} className="p-3 bg-white hover:bg-gray-50 rounded-lg border border-gray-100 transition-colors group cursor-pointer shadow-sm">
                <div className="flex gap-3">
                  <div 
                    className="w-16 h-16 rounded-lg bg-cover bg-center shrink-0 border border-gray-200"
                    style={{ backgroundImage: `url('${incident.imageUrl}')` }}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                        <span className={`text-[10px] font-black uppercase ${incident.severity === 'critical' ? 'text-brick-red' : 'text-amber-clay'}`}>
                          {incident.severity}
                        </span>
                        <span className="text-[10px] text-gray-400">{incident.timeAgo}</span>
                    </div>
                    <p className="text-xs font-bold text-background-dark truncate">{incident.location}</p>
                    <p className="text-[10px] text-gray-500 mt-1 line-clamp-2">{incident.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="p-3 text-xs font-bold text-primary hover:bg-gray-50 rounded-b-xl border-t border-gray-200/50 text-center transition-colors">
             View All Incidents
          </button>
        </div>
      </div>

      {/* Floating Map Controls */}
      <div className="absolute bottom-24 right-6 sm:bottom-6 sm:right-6 z-10 flex flex-col gap-3">
        {/* Map Layers */}
        <div className="bg-background-light p-1.5 rounded-xl shadow-2xl border border-gray-200 flex flex-col gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white shadow-lg transition-transform active:scale-95">
                <Icon name="layers" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 text-gray-500 transition-colors">
                <Icon name="water_drop" />
            </button>
            <div className="h-px bg-gray-200 mx-1"></div>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 text-gray-500 transition-colors">
                <Icon name="add" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 text-gray-500 transition-colors">
                <Icon name="remove" />
            </button>
        </div>
        <button className="w-10 h-10 bg-background-light flex items-center justify-center rounded-xl shadow-2xl border border-gray-200 text-primary hover:bg-gray-50 transition-colors">
            <Icon name="my_location" />
        </button>
      </div>

      {/* Bottom Status Bar */}
      <div className="absolute bottom-6 left-6 right-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-10 flex justify-center pointer-events-none">
        <div className="bg-background-dark/90 backdrop-blur-lg border border-white/10 rounded-full px-6 py-3 flex items-center gap-4 sm:gap-8 shadow-2xl pointer-events-auto max-w-full overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-3 shrink-0">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest hidden sm:block">Repair Velocity</p>
                <div className="w-16 sm:w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-primary"></div>
                </div>
                <span className="text-xs font-bold text-white">78%</span>
            </div>
            <div className="w-px h-4 bg-white/10 shrink-0"></div>
            <div className="flex items-center gap-3 shrink-0">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest hidden sm:block">Urban Monsoon Index</p>
                <div className="flex items-center gap-1">
                    <Icon name="cloudy_snowing" className="text-sm text-primary" />
                    <span className="text-xs font-bold text-white">High Risk (0.72)</span>
                </div>
            </div>
            <div className="w-px h-4 bg-white/10 shrink-0 hidden sm:block"></div>
            <button className="bg-primary hover:bg-primary-dark text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full tracking-tighter transition-colors hidden sm:block">
                Export Situation Report
            </button>
        </div>
      </div>
    </div>
  );
};