
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (id: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#f6f6f7]">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 bg-[#ebebed] border-r border-[#d2d5d9] flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-[#d2d5d9]">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 bg-[#008060] rounded flex-shrink-0 flex items-center justify-center text-white font-bold">S</div>
            {isSidebarOpen && <span className="font-semibold text-[#202223] truncate">Subscripflow</span>}
          </div>
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-gray-200 rounded"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 p-2 rounded transition-colors ${
                activeTab === item.id 
                  ? 'bg-white text-[#202223] shadow-sm font-medium border border-[#d2d5d9]' 
                  : 'text-[#6d7175] hover:bg-[#e1e3e5]'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#d2d5d9]">
          <div className="flex items-center gap-2">
            <img src="https://picsum.photos/32/32" className="rounded-full w-8 h-8" alt="Store logo" />
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-gray-800 truncate">Coffee Roasters Co.</p>
                <p className="text-[10px] text-gray-500 truncate">Development Store</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-white border-b border-[#d2d5d9] flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-[#202223]">
              {NAV_ITEMS.find(n => n.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="bg-[#f1f2f3] border border-[#d2d5d9] rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#005bd3] w-64"
                />
             </div>
             <button className="p-1 text-gray-500 hover:text-gray-700">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
