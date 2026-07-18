import React, { useState } from 'react';
import ProfileCard from './components/ProfileCard';

const TEAM_MEMBERS = [
  { id: 1, name: 'Patrick', role: 'Frontend Engineer', photoUrl: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=256&h=256', bio: 'Obsessed with React, animations, and creating seamless user experiences. Coffee enthusiast.', githubUrl: 'https://github.com/patrick' },
  { id: 2, name: 'Richmond', role: 'Backend Developer', photoUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=256&h=256', bio: 'Node.js and Go expert. Building scalable microservices and optimizing database queries.', githubUrl: 'https://github.com/richmond' },
  { id: 3, name: 'Regina', role: 'UX Designer', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256', bio: 'Translating complex requirements into intuitive, gorgeous interfaces. Figma is my playground.', githubUrl: 'https://github.com/regina' },
  { id: 4, name: 'Derrick', role: 'Project Manager', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256', bio: 'Agile evangelist keeping the team unblocked and delivering value on time.', githubUrl: 'https://github.com/derrick' },
  { id: 5, name: 'Faisal', role: 'QA Engineer', photoUrl: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=256&h=256', bio: 'Breaking things so our users don\'t have to. Automated testing advocate.', githubUrl: 'https://github.com/faisal' },
  { id: 6, name: 'Rohi', role: 'DevOps Engineer', photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=256&h=256', bio: 'Kubernetes wizard. Ensures our infrastructure is highly available and secure.', githubUrl: 'https://github.com/rohi' },
];

const App = () => {
  const [expandedCards, setExpandedCards] = useState(new Set());

  const toggleCard = (id) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 sm:px-8 lg:px-12">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-4 tracking-tight">
            Meet Our Team
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
            The brilliant minds behind our next-generation digital experiences.
          </p>
          
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 backdrop-blur-sm shadow-xl">
            <span className="relative flex h-3 w-3">
              {expandedCards.size > 0 && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${expandedCards.size > 0 ? 'bg-indigo-500' : 'bg-slate-600'}`}></span>
            </span>
            <p className="text-white font-medium">
              <span className="text-indigo-400 font-bold">{expandedCards.size}</span>
              {' '}card{expandedCards.size !== 1 ? 's' : ''} currently expanded
            </p>
          </div>
        </header>

        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <ProfileCard
              key={member.id}
              name={member.name}
              role={member.role}
              photoUrl={member.photoUrl}
              bio={member.bio}
              githubUrl={member.githubUrl}
              isExpanded={expandedCards.has(member.id)}
              onToggle={() => toggleCard(member.id)}
            />
          ))}
        </main>
      </div>
    </div>
  );
};

export default App;