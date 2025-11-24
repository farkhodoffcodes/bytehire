import React, { useState } from 'react';
import { Candidate } from '../types';
import { User, MapPin, MessageSquare } from 'lucide-react';
import { generateInterviewQuestion } from '../services/geminiService';

interface CandidateCardProps {
  candidate: Candidate;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
  const [question, setQuestion] = useState<string | null>(null);
  const [loadingQ, setLoadingQ] = useState(false);

  const handleAsk = async () => {
    if (question) return;
    setLoadingQ(true);
    const q = await generateInterviewQuestion(candidate.role);
    setQuestion(q);
    setLoadingQ(false);
  };

  return (
    <div className="glass p-4 rounded-xl flex flex-col gap-3 hover:bg-white/5 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
            {candidate.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-medium truncate">{candidate.name}</h4>
          <p className="text-emerald-400 text-xs truncate">{candidate.role}</p>
        </div>
        <div className="text-right">
          <span className="block text-lg font-bold text-white">{candidate.matchScore}%</span>
          <span className="text-[10px] text-gray-400 uppercase">Match</span>
        </div>
      </div>
      
      <div className="flex items-center gap-1 text-gray-400 text-xs">
        <MapPin size={12} />
        <span>{candidate.location}</span>
      </div>

      <div className="flex flex-wrap gap-1 mt-1">
        {candidate.skills.slice(0, 3).map(skill => (
            <span key={skill} className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-gray-300 border border-white/5">
                {skill}
            </span>
        ))}
      </div>

      <p className="text-xs text-gray-400 line-clamp-2">
        {candidate.bio}
      </p>

      <div className="pt-2 border-t border-white/5">
         {question ? (
             <div className="p-2 bg-emerald-900/20 rounded border border-emerald-500/20 text-xs text-emerald-200 italic">
                 " {question} "
             </div>
         ) : (
            <button 
                onClick={handleAsk}
                disabled={loadingQ}
                className="w-full py-1.5 rounded flex items-center justify-center gap-2 text-xs font-medium text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            >
                <MessageSquare size={12} />
                {loadingQ ? "Generating..." : "Generate Interview Question"}
            </button>
         )}
      </div>
    </div>
  );
};

export default CandidateCard;