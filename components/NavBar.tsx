import React from 'react';
import { Home, BookOpen, Users } from 'lucide-react';

interface NavBarProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentTab, setTab }) => {
  const navItems = [
    { id: 'album', icon: Home, label: 'Album' },
    { id: 'story', icon: BookOpen, label: 'Diary' },
    { id: 'profiles', icon: Users, label: 'Friends' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-2 py-2 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.1)] border border-white/50 ring-1 ring-gray-100">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`relative flex flex-col items-center justify-center w-16 h-16 rounded-full transition-all duration-300 ${
              currentTab === item.id 
                ? 'bg-gradient-to-br from-y2k-pink to-haru-accent text-white shadow-md -translate-y-2' 
                : 'text-gray-400 hover:bg-gray-50'
            }`}
          >
            <item.icon size={22} strokeWidth={currentTab === item.id ? 3 : 2} />
            <span className="text-[10px] font-bold mt-0.5">{item.label}</span>
            
            {/* Active Dot */}
            {currentTab === item.id && (
               <div className="absolute -bottom-1 w-1.5 h-1.5 bg-y2k-yellow rounded-full shadow-sm"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavBar;