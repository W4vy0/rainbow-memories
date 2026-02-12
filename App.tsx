import React, { useState, useMemo } from 'react';
import { memories } from './data';
import { Memory, CharacterType } from './types';
import NavBar from './components/NavBar';
import PhotoCard from './components/PhotoCard';
import MemoryModal from './components/MemoryModal';
import StoryView from './components/StoryView';
import ProfileView from './components/ProfileView';
import { Filter, Star } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('album');
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [filter, setFilter] = useState<CharacterType | 'ALL'>('ALL');

  const filteredMemories = useMemo(() => {
    if (filter === 'ALL') return memories;
    return memories.filter(m => m.character === filter || m.character === 'BOTH');
  }, [filter]);

  const renderContent = () => {
    switch (activeTab) {
      case 'story':
        return <StoryView />;
      case 'profiles':
        return <ProfileView />;
      default:
        return (
          <div className="px-4 py-2 pb-32 animate-in fade-in duration-500">
            {/* Filter Buttons - Retro Pill Style */}
            <div className="sticky top-0 z-40 py-4 flex gap-3 overflow-x-auto no-scrollbar mb-4 pl-1">
              <button 
                onClick={() => setFilter('ALL')}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all border-2 shadow-[4px_4px_0_0_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none whitespace-nowrap flex items-center gap-1 bg-y2k-yellow border-gray-800 text-gray-900`}
              >
                All Moments
              </button>
            </div>

            {/* Masonry-like Grid */}
            <div className="columns-2 gap-6 space-y-6 px-1">
              {filteredMemories.map(memory => (
                <PhotoCard 
                  key={memory.id} 
                  memory={memory} 
                  onClick={setSelectedMemory} 
                />
              ))}
            </div>
            
            {filteredMemories.length === 0 && (
              <div className="text-center py-20 text-gray-400 bg-white/50 rounded-xl m-4 border-2 border-dashed border-gray-200">
                <p className="text-xl">No memories yet...</p>
                <p className="text-sm mt-2">✨ Make some today! ✨</p>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen w-full relative">
      
      {/* Header - Y2K Style */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-center sticky top-0 z-30 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white px-3 py-1 rounded-lg border border-gray-200">
             <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 tracking-tight">
               멍멍냥냥
             </h1>
          </div>
        </div>
        
        <div className="w-10 h-10 rounded-full bg-white border-2 border-pink-200 p-0.5 overflow-hidden shadow-sm">
           <img src="https://i.postimg.cc/TPfWcMJM/Kakao-Talk-20260212-214152036-02.jpg" alt="User" className="w-full h-full object-cover rounded-full" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-2xl mx-auto min-h-[calc(100vh-80px)]">
        {renderContent()}
      </main>

      {/* Navigation */}
      <NavBar currentTab={activeTab} setTab={setActiveTab} />

      {/* Modal */}
      {selectedMemory && (
        <MemoryModal 
          memory={selectedMemory} 
          onClose={() => setSelectedMemory(null)} 
        />
      )}
    </div>
  );
};

export default App;