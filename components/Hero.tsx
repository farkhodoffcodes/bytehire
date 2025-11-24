import React, { useState } from 'react';
import SearchWidget from './SearchWidget';
import CandidateCard from './CandidateCard';
import { Candidate, SearchParams } from '../types';
import { searchCandidates } from '../services/geminiService';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    const results = await searchCandidates(params);
    setCandidates(results);
    setHasSearched(true);
    setIsLoading(false);
  };

  return (
    <section className="relative pt-32 pb-20 px-6 min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#022c22] via-slate-900 to-black -z-20"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-emerald-900/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="space-y-10">
          <div>
             <h1 className="text-6xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-[0.95] text-white mb-8">
                Hire top <br/>
                <span className="font-light text-emerald-400/80 font-serif italic pr-2">tech</span>
                talent <br/>
                wisely
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed">
                Leverage our AI-driven platform to find, vet, and interview the best developers for your team in record time.
            </p>
          </div>

          <div className="flex items-center gap-6">
             <button className="w-24 h-24 rounded-full bg-white text-black font-medium flex flex-col items-center justify-center gap-1 hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)] z-10">
                <span>Explore!</span>
                <ArrowRight size={16} className="-rotate-45"/>
             </button>
             
             <div className="flex flex-col">
                <span className="text-white font-medium text-sm">Watch demo</span>
                <span className="text-gray-500 text-xs">1 min 20 sec</span>
             </div>
          </div>
          
          {/* Stats Mini-section */}
          {hasSearched && candidates.length > 0 && (
             <div className="glass p-6 rounded-2xl border-l-4 border-emerald-500 max-w-md animate-fadeIn">
                <h3 className="text-lg font-semibold text-white mb-4">Top Candidates Found</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {candidates.map(c => (
                        <CandidateCard key={c.id} candidate={c} />
                    ))}
                </div>
             </div>
          )}
        </div>

        {/* Right Content - Phone Mockup */}
        <div className="relative flex flex-col items-center lg:items-end">
            
            <div className="relative z-10 w-full max-w-[400px]">
                <SearchWidget onSearch={handleSearch} isLoading={isLoading} />
                
                {/* Floating Badge */}
                <div className="absolute top-[20%] -left-16 bg-glass backdrop-blur-md p-4 rounded-xl border border-white/10 hidden xl:block animate-bounce-slow">
                    <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-2 rounded-lg">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Status</p>
                            <p className="text-sm font-bold text-white">Matches Found</p>
                        </div>
                    </div>
                </div>
                
                <div className="text-center mt-8">
                    <p className="text-white text-lg font-medium">Mobile App Available</p>
                    <a href="#" className="text-emerald-400 text-sm underline underline-offset-4 hover:text-emerald-300">Download ↓</a>
                </div>
            </div>

            {/* Decorative Lines behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[120%] -z-10 opacity-30 pointer-events-none">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full stroke-emerald-500/30 fill-none" strokeWidth="0.5">
                    <path d="M50 0 L50 100" />
                    <path d="M0 50 L100 50" />
                    <circle cx="50" cy="50" r="30" />
                    <path d="M20 80 Q 50 20 80 80" />
                </svg>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;