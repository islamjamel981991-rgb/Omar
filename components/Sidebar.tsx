import React from 'react';
import { FeatureCategory } from '../types';
import * as Icons from 'lucide-react';

interface SidebarProps {
  selectedCategory: FeatureCategory;
  onSelectCategory: (category: FeatureCategory) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, onSelectCategory, isOpen, toggleSidebar }) => {
  const categories = Object.values(FeatureCategory);

  const getIcon = (category: FeatureCategory) => {
    switch (category) {
      case FeatureCategory.DETECTION: return <Icons.ScanEye size={20} />;
      case FeatureCategory.ANALYSIS: return <Icons.BarChart2 size={20} />;
      case FeatureCategory.TEXT: return <Icons.FileText size={20} />;
      case FeatureCategory.PEOPLE: return <Icons.Users size={20} />;
      case FeatureCategory.CREATIVE: return <Icons.Sparkles size={20} />;
      case FeatureCategory.TECHNICAL: return <Icons.Cpu size={20} />;
      case FeatureCategory.INDUSTRY: return <Icons.Briefcase size={20} />;
      default: return <Icons.Grid size={20} />;
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
      />

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 z-30 h-full w-64 glass-panel border-r border-slate-700
        transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col
      `}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-700/50">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Icons.Eye className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Omar Vision
          </h1>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                onSelectCategory(category);
                if (window.innerWidth < 1024) toggleSidebar();
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${selectedCategory === category 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}
              `}
            >
              {getIcon(category)}
              <span className="font-medium text-sm">{category}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700/50">
          <div className="bg-slate-800/50 p-3 rounded-lg flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center font-bold text-xs">
               AI
             </div>
             <div>
               <p className="text-xs font-medium text-slate-300">MADED BY</p>
               <p className="text-xs text-slate-500">ENG OMAR</p>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};