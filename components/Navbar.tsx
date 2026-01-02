import React from 'react';
import { Search, Bell, User, MessageSquare } from './Icons';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 h-16 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold">
            r
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 hidden md:block">reddit<span className="text-orange-600">refresh</span></span>
        </div>
        
        <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-full w-96 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-500 focus-within:shadow-md">
          <Search className="w-4 h-4 text-slate-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search r/lululemon" 
            className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
          <MessageSquare className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
          <Bell className="w-5 h-5" />
        </button>
        <button className="flex items-center gap-2 p-1 pr-3 hover:bg-slate-100 rounded-full border border-transparent hover:border-slate-200 transition-colors">
          <div className="w-8 h-8 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-full flex items-center justify-center text-white">
            <User className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium text-slate-700 hidden sm:block">User</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;