import React from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

const ProfileCard = ({ name, role, photoUrl, bio, githubUrl, isExpanded, onToggle }) => {
  return (
    <div 
      className={`group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_8px_32px_0_rgba(100,100,255,0.4)] cursor-pointer ${isExpanded ? 'ring-2 ring-indigo-400 bg-white/10 shadow-[0_8px_32px_0_rgba(100,100,255,0.5)]' : ''}`}
      onClick={onToggle}
    >
      <div className="p-8 flex flex-col items-center">
        <div className="relative mb-5">
          <img 
            src={photoUrl} 
            alt={name} 
            className="w-28 h-28 rounded-full object-cover border-4 border-indigo-400/30 group-hover:border-indigo-400 transition-colors duration-300" 
          />
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(255,255,255,0.2)] pointer-events-none"></div>
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{name}</h3>
        <p className="text-sm font-medium text-indigo-300 mb-2 uppercase tracking-widest">{role}</p>
        
        <div 
          className={`w-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isExpanded ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
        >
          <div className="pt-5 border-t border-white/20 flex flex-col items-center">
            <p className="text-gray-300 text-sm text-center mb-6 leading-relaxed px-2">{bio}</p>
            <a 
              href={githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 text-sm font-semibold text-white bg-indigo-600/90 hover:bg-indigo-500 px-6 py-2.5 rounded-full transition-all duration-300 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] active:scale-95 w-max"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={18} />
              Profile
            </a>
          </div>
        </div>
        
        <div className={`absolute top-5 right-5 text-gray-400 transition-all duration-500 ${isExpanded ? 'text-indigo-400 rotate-180' : 'group-hover:text-white'}`}>
          <ChevronDown size={24} />
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
