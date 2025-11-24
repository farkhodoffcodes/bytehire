import React from 'react';
import { Users } from 'lucide-react';

const StatsSection: React.FC = () => {
  return (
    <section className="px-6 py-20 bg-black relative overflow-hidden">
       <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          
          {/* Large Feature Card */}
          <div className="glass rounded-3xl p-10 flex flex-col justify-between h-full min-h-[300px] relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-900/20 rounded-full blur-[80px] group-hover:bg-emerald-800/30 transition-colors"></div>
             
             <div>
                <span className="px-3 py-1 rounded-full border border-white/20 text-xs text-white uppercase tracking-widest">About us</span>
                <h2 className="mt-8 text-4xl md:text-5xl font-medium text-white leading-tight">
                    Recruiting the <br/> best for your <br/> team
                </h2>
             </div>
             
             <div className="flex items-center gap-4 mt-12">
                <button className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-black hover:scale-110 transition-transform">
                    <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                        <path d="M13 8L1 15V1L13 8Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    </svg>
                </button>
                <span className="text-sm font-medium text-white">How it works?</span>
             </div>
             
             {/* Separator Line */}
             <div className="absolute top-10 bottom-10 left-1/2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block"></div>

             {/* Right side content of the card */}
             <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/10 mb-4">
                    <img src="https://picsum.photos/200/200?grayscale" alt="Recruiter" className="w-full h-full object-cover" />
                </div>
             </div>
          </div>

          {/* Stats Number */}
          <div className="flex flex-col justify-center pl-0 md:pl-10">
             <h2 className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-emerald-900/50">
                 124k
             </h2>
             <div className="flex items-center justify-between mt-4 border-t border-white/10 pt-6">
                <div>
                    <p className="text-xl text-white font-medium">Applicants</p>
                    <p className="text-sm text-gray-400 mt-1">Ready to start your project and <br/> boost your tech team</p>
                </div>
                <div className="flex -space-x-3">
                     <div className="w-12 h-12 rounded-full border-2 border-black overflow-hidden">
                        <img src="https://picsum.photos/seed/1/100" className="w-full h-full object-cover" />
                     </div>
                     <div className="w-12 h-12 rounded-full border-2 border-black overflow-hidden">
                        <img src="https://picsum.photos/seed/2/100" className="w-full h-full object-cover" />
                     </div>
                     <div className="w-12 h-12 rounded-full border-2 border-black bg-emerald-900 flex items-center justify-center text-xs text-emerald-400">
                        +2k
                     </div>
                </div>
             </div>
             
             <div className="mt-8 flex justify-end">
                <ArrowIcon />
             </div>
          </div>
       </div>
    </section>
  );
};

const ArrowIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
        <path d="M7 17L17 7" />
        <path d="M7 7H17V17" />
    </svg>
)

export default StatsSection;