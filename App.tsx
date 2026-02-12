import React, { useState, useMemo, useRef, useEffect } from 'react';
import { memories } from './data';
import { Memory, CharacterType } from './types';
import NavBar from './components/NavBar';
import PhotoCard from './components/PhotoCard';
import MemoryModal from './components/MemoryModal';
import StoryView from './components/StoryView';
import ProfileView from './components/ProfileView';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';

const App: React.FC = () => {
  // Login State
  const [userName, setUserName] = useState<string | null>(null);
  const [inputName, setInputName] = useState('');
  
  // App State
  const [activeTab, setActiveTab] = useState('album');
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [filter, setFilter] = useState<CharacterType | 'ALL'>('ALL');
  
  // BGM State
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Set initial volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // 30% volume
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputName.trim()) return;
    
    setUserName(inputName);
    
    // Try to play music on user interaction (entering the app)
    if (audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch(error => {
          console.log("Auto-play prevented:", error);
          setIsPlaying(false);
        });
      }
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const filteredMemories = useMemo(() => {
    if (filter === 'ALL') return memories;
    return memories.filter(m => m.character === filter || m.character === 'BOTH');
  }, [filter]);

  // --- Landing Page View ---
  if (!userName) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden">
         {/* Background Elements */}
         <div className="absolute top-10 left-10 text-4xl animate-bounce delay-100">🐶</div>
         <div className="absolute bottom-20 right-10 text-4xl animate-bounce delay-700">🐱</div>
         
         <form 
           onSubmit={handleLogin}
           className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-[8px_8px_0_0_rgba(255,183,178,0.5)] border-2 border-white w-full max-w-sm flex flex-col items-center gap-6 animate-in zoom-in duration-500 relative"
         >
            {/* Tape Decoration */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-y2k-yellow/80 rotate-2 shadow-sm"></div>

            <div className="text-center mt-4">
              <h1 className="text-4xl font-black text-gray-800 leading-tight mb-2">
                <span className="text-haru-accent">하루</span>&
                <span className="text-y2k-blue">루나</span><br/>
                사진앨범
              </h1>
              <p className="text-gray-500 text-sm font-bold flex items-center justify-center gap-1">
                <Sparkles size={14} className="text-yellow-400" />
                우리의 추억을 모아뒀어
                <Sparkles size={14} className="text-yellow-400" />
              </p>
            </div>

            {/* Profile Circles Decoration */}
            <div className="flex -space-x-4 mb-2">
              <div className="w-16 h-16 rounded-full border-4 border-white shadow-md overflow-hidden bg-orange-100">
                <img src="https://i.postimg.cc/jSkGHtb4/Kakao-Talk-20260212-214152036.jpg" alt="Haru" className="w-full h-full object-cover" />
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-white shadow-md overflow-hidden bg-slate-100">
                <img src="https://i.postimg.cc/BvLRNkSF/Kakao-Talk-20260212-214152036-01.jpg" alt="Luna" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="w-full space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 ml-2">이름을 알려줘!</label>
                <input 
                  type="text" 
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="너의 이름은..." 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 text-center outline-none focus:border-y2k-pink focus:bg-white transition-all font-bold text-gray-700 placeholder:text-gray-300 text-lg"
                  autoFocus
                />
              </div>
              
              <button 
                type="submit"
                disabled={!inputName.trim()}
                className="w-full bg-gradient-to-r from-y2k-pink to-haru-accent text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>구경하기</span>
                <Heart size={16} fill="currentColor" />
              </button>
            </div>
         </form>
      </div>
    );
  }

  // --- Main App View ---
  const renderContent = () => {
    switch (activeTab) {
      case 'story':
        return <StoryView />;
      case 'profiles':
        return <ProfileView />;
      default:
        return (
          <div className="px-4 py-2 pb-32 animate-in fade-in duration-500">
            {/* Filter Buttons */}
            <div className="sticky top-[72px] z-40 py-4 flex gap-3 overflow-x-auto no-scrollbar mb-4 pl-1 bg-gradient-to-b from-[#FFFDF9]/90 to-transparent">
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
    <div className="min-h-screen w-full relative pb-10">
      
      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="https://assets.mixkit.co/music/preview/mixkit-cat-walk-371.mp3" type="audio/mpeg" />
      </audio>

      {/* Header */}
      <header className="px-6 pt-6 pb-2 flex justify-between items-center sticky top-0 z-50 bg-[#FFFDF9]/90 backdrop-blur-sm border-b border-gray-100/50">
        <div className="flex flex-col gap-1">
          <div className="relative group w-fit">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white px-3 py-1 rounded-lg border border-gray-200">
               <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 tracking-tight cursor-default">
                 멍멍냥냥
               </h1>
            </div>
          </div>
          
          <button 
            onClick={toggleMusic}
            className={`flex items-center gap-2 px-2 py-1 rounded-full text-xs font-bold transition-all w-fit ${isPlaying ? 'bg-pink-100 text-pink-500 animate-pulse' : 'bg-gray-100 text-gray-400'}`}
          >
            {isPlaying ? <Volume2 size={12} /> : <VolumeX size={12} />}
            <span>{isPlaying ? 'Now Playing...' : 'BGM Off'}</span>
          </button>
        </div>
        
        <div className="flex items-center gap-2">
            <span className="hidden sm:block text-sm font-bold text-gray-400">Hi, {userName}!</span>
            <div className="w-10 h-10 rounded-full bg-white border-2 border-pink-200 p-0.5 overflow-hidden shadow-sm">
            <img src="https://i.postimg.cc/TPfWcMJM/Kakao-Talk-20260212-214152036-02.jpg" alt="User" className="w-full h-full object-cover rounded-full" />
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-2xl mx-auto min-h-screen">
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