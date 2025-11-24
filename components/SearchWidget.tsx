import React, { useState } from 'react';
import { SearchParams } from '../types';
import { Search, Check, Loader2 } from 'lucide-react';

interface SearchWidgetProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const SearchWidget: React.FC<SearchWidgetProps> = ({ onSearch, isLoading }) => {
  const [specialization, setSpecialization] = useState('');
  const [region, setRegion] = useState('Global');
  const [useAI, setUseAI] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ specialization, region, useAI });
  };

  return (
    <div className="relative w-full max-w-xs mx-auto md:max-w-sm bg-black rounded-[2.5rem] border-8 border-gray-800 shadow-2xl overflow-hidden h-[600px] flex flex-col">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-xl z-20"></div>
      
      {/* Screen Content */}
      <div className="flex-1 bg-[#0f1311] relative flex flex-col">
         {/* Status Bar Area */}
         <div className="h-10 w-full flex items-center justify-between px-6 text-[10px] text-gray-400 z-10 mt-2">
             <span>9:41</span>
             <div className="flex gap-1">
                 <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                 <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
             </div>
         </div>

         {/* Header */}
         <div className="px-6 pt-4 pb-6">
             <div className="w-8 h-8 rounded-full overflow-hidden mb-4 border border-gray-700">
                 <img src="https://picsum.photos/64/64" alt="User" className="w-full h-full object-cover"/>
             </div>
             <h3 className="text-xl text-white font-semibold leading-tight">
                 Find your candidate <br/> in minutes
             </h3>
         </div>

         {/* Form */}
         <form onSubmit={handleSubmit} className="px-5 flex flex-col gap-4 z-10">
            <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-wider ml-1">Specialisation</label>
                <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                    <input 
                        type="text" 
                        value={specialization}
                        onChange={(e) => setSpecialization(e.target.value)}
                        placeholder="e.g. React Developer"
                        className="bg-transparent w-full text-sm text-white placeholder-gray-600 focus:outline-none"
                    />
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-wider ml-1">Region</label>
                 <div className="relative bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                    <select 
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="bg-transparent w-full text-sm text-white appearance-none focus:outline-none [&>option]:bg-gray-900"
                    >
                        <option value="Global">Global</option>
                        <option value="North America">North America</option>
                        <option value="Europe">Europe</option>
                        <option value="Asia Pacific">Asia Pacific</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        ▼
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 py-2">
                <button 
                    type="button"
                    onClick={() => setUseAI(!useAI)}
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${useAI ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-gray-600 text-transparent'}`}
                >
                    <Check size={14} strokeWidth={4} />
                </button>
                <span className="text-sm text-gray-300">Using AI tools</span>
            </div>

            <button 
                type="submit"
                disabled={isLoading}
                className="mt-4 w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
            >
                {isLoading ? <Loader2 className="animate-spin" size={18}/> : "Start search"}
            </button>
         </form>

         {/* Background Decorations */}
         <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/20 to-transparent pointer-events-none"></div>
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-700 rounded-full z-20"></div>
    </div>
  );
};

export default SearchWidget;