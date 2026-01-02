import React from 'react';
import { Settings, BarChart2, Bookmark, Flag, Award, Filter, Eye } from './Icons';

export const LeftSidebar: React.FC = () => {
  return (
    <div className="hidden lg:flex flex-col gap-4 w-64 h-[calc(100vh-4rem)] sticky top-16 p-4 border-r border-slate-200 overflow-y-auto">
      
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Thread Tools</h3>
        <ul className="space-y-0.5">
          <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-brand-50 hover:text-brand-600 cursor-pointer transition-colors group">
            <Filter className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Sort Comments</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-brand-50 hover:text-brand-600 cursor-pointer transition-colors group">
            <Bookmark className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Save Thread</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-brand-50 hover:text-brand-600 cursor-pointer transition-colors group">
            <BarChart2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">View Analytics</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-brand-50 hover:text-brand-600 cursor-pointer transition-colors group">
            <Award className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Award Post</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors group">
            <Flag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Report</span>
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Display Options</h3>
        <ul className="space-y-0.5">
           <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-brand-50 hover:text-brand-600 cursor-pointer transition-colors group">
            <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Show/Hide Media</span>
          </li>
          <li className="flex items-center gap-3 p-2 rounded-lg text-slate-600 hover:bg-brand-50 hover:text-brand-600 cursor-pointer transition-colors group">
            <Settings className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">Preferences</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export const RightSidebar: React.FC = () => {
  return (
    <div className="hidden xl:block w-80 h-fit sticky top-20 p-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white text-xl font-bold">
            Ω
          </div>
          <div>
            <h2 className="font-bold text-slate-900">r/lululemon</h2>
            <p className="text-xs text-slate-500">245k Members • 1.2k Online</p>
          </div>
        </div>
        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
          A place for all things lululemon. Reviews, fit pics, questions, and general discussion about the brand and its products.
        </p>
        <button className="w-full bg-slate-900 text-white font-semibold py-2 rounded-lg hover:bg-slate-800 transition-colors">
          Join Community
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <h3 className="font-bold text-slate-900 mb-3 text-sm">Community Rules</h3>
        <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600">
          <li className="hover:text-brand-600 cursor-pointer">Be kind and respectful</li>
          <li className="hover:text-brand-600 cursor-pointer">No buying/selling posts</li>
          <li className="hover:text-brand-600 cursor-pointer">Use appropriate flairs</li>
          <li className="hover:text-brand-600 cursor-pointer">No low effort posts</li>
        </ol>
      </div>
    </div>
  );
};