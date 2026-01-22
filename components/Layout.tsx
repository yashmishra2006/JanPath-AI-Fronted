import React from 'react';
import { ViewState } from '../types';
import { Icon } from './Icon';
import { PROFILE_IMG } from '../constants';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, children }) => {
  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between h-14 bg-background-dark/95 backdrop-blur-md border-b border-white/10 px-6 shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <div className={`p-1.5 rounded-lg flex items-center justify-center ${currentView === 'navigator' ? 'text-primary' : 'bg-primary'}`}>
              {currentView === 'navigator' ? (
                 <svg className="size-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
                 </svg>
              ) : (
                <Icon name="road" className="text-white text-xl" />
              )}
            </div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              JanPath <span className="text-primary">AI</span>
            </h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`text-sm font-medium h-14 flex items-center px-1 border-b-2 transition-colors ${currentView === 'dashboard' ? 'text-white border-primary' : 'text-white/60 border-transparent hover:text-white'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => onNavigate('directory')}
              className={`text-sm font-medium h-14 flex items-center px-1 border-b-2 transition-colors ${currentView === 'directory' ? 'text-white border-primary' : 'text-white/60 border-transparent hover:text-white'}`}
            >
              Directory
            </button>
             <button 
              onClick={() => onNavigate('navigator')}
              className={`text-sm font-medium h-14 flex items-center px-1 border-b-2 transition-colors ${currentView === 'navigator' ? 'text-white border-primary' : 'text-white/60 border-transparent hover:text-white'}`}
            >
              Navigator
            </button>
            <button className="text-sm font-medium text-white/60 hover:text-white transition-colors h-14 flex items-center">
              Analytics
            </button>
          </nav>
        </div>

        {/* View Specific Header Content */}
        <div className="flex items-center gap-4">
          
          {currentView === 'dashboard' && (
            <div className="hidden lg:flex items-center bg-background-darker/50 rounded-lg p-1 border border-white/10">
              <div className="flex gap-1">
                <button className="px-3 py-1.5 text-xs font-semibold bg-primary rounded text-white shadow-sm">All Wards</button>
                <button className="px-3 py-1.5 text-xs font-semibold text-white/60 hover:bg-white/5 rounded transition-colors">Past 24h</button>
              </div>
              <div className="mx-2 w-[1px] h-4 bg-white/20"></div>
              <button className="p-1.5 hover:bg-white/5 rounded text-white/60 transition-colors">
                <Icon name="filter_alt" className="text-sm" />
              </button>
            </div>
          )}

          {currentView === 'directory' && (
            <div className="hidden lg:flex flex-1 justify-end gap-6 items-center">
                <label className="flex flex-col min-w-40 h-9 max-w-64">
                    <div className="flex w-full flex-1 items-stretch rounded-lg bg-ash-grey overflow-hidden border border-white/5 focus-within:border-white/20 transition-colors">
                        <div className="text-white/50 flex items-center justify-center pl-3">
                            <Icon name="search" className="text-[18px]" />
                        </div>
                        <input className="flex w-full min-w-0 flex-1 border-none bg-transparent text-white focus:ring-0 placeholder:text-white/40 text-sm px-2" placeholder="Search by ID or Street" />
                    </div>
                </label>
                <button className="bg-primary hover:bg-primary-dark text-white px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
                    <Icon name="add_location" className="text-[18px]" />
                    <span>Report New</span>
                </button>
            </div>
          )}

        {currentView === 'navigator' && (
             <div className="flex gap-3">
                <button className="hidden sm:flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-xs font-bold hover:bg-blue-600 transition-all shadow-lg shadow-primary/20">
                    <span>Live Stream</span>
                </button>
            </div>
        )}

          <div className="flex items-center gap-3 pl-2">
            <button className="p-2 hover:bg-white/5 rounded-full relative transition-colors text-white/80 hover:text-white">
              <Icon name="notifications" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brick-red rounded-full ring-2 ring-background-dark"></span>
            </button>
            <div 
              className="w-8 h-8 rounded-full bg-cover bg-center border border-white/20 shadow-md"
              style={{ backgroundImage: `url('${PROFILE_IMG}')` }}
            ></div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative w-full overflow-hidden bg-background-darker">
        {children}
      </main>
    </div>
  );
};