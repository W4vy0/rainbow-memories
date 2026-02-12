import React from 'react';
import { profiles } from '../data';
import { Ruler, Sparkles, Heart, Star } from 'lucide-react';

const ProfileView: React.FC = () => {
  return (
    <div className="px-4 py-6 pb-32 max-w-lg mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 inline-block border-b-4 border-y2k-pink px-4 pb-1">Family Profile</h2>
      </div>
      
      {profiles.map((profile, idx) => (
        <div 
          key={profile.id} 
          className="relative bg-white rounded-3xl shadow-[0_10px_0_0_rgba(0,0,0,0.05)] border-2 border-gray-100 overflow-hidden group"
        >
          {/* Top colored bar */}
          <div className={`h-24 ${profile.imageColor} relative`}>
             <div className="absolute inset-0 bg-white/20 bg-[radial-gradient(circle,transparent_2px,#fff_2px)] bg-[length:8px_8px] opacity-50"></div>
          </div>

          {/* Avatar */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-28 h-28 bg-white p-1.5 rounded-full shadow-md">
             <div className={`w-full h-full rounded-full overflow-hidden border-4 ${profile.imageColor.replace('bg-', 'border-')}`}>
                <img 
                  src={profile.avatarUrl || `https://picsum.photos/seed/${profile.id}Profile/200/200`} 
                  alt={profile.name} 
                  className="w-full h-full object-cover" 
                />
             </div>
             <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm border border-gray-100">
                {profile.id === 'HARU' ? '🐶' : '🐱'}
             </div>
          </div>

          <div className="pt-16 pb-6 px-6 text-center">
             <h3 className="text-3xl font-bold text-gray-800 mb-1">{profile.name}</h3>
             <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-sm font-bold mb-4 border border-gray-200">
               {profile.role}
             </span>

             <div className="grid grid-cols-3 gap-2 mb-6">
                <div className="bg-gray-50 rounded-xl p-2 border border-gray-100">
                   <span className="block text-xs text-gray-400">AGE</span>
                   <span className="text-lg font-bold text-gray-700">{profile.age}</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-2 border border-gray-100">
                   <span className="block text-xs text-gray-400">MBTI</span>
                   <span className="text-lg font-bold text-gray-700">{profile.mbti}</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-2 border border-gray-100">
                   <span className="block text-xs text-gray-400">TALL</span>
                   <span className="text-lg font-bold text-gray-700">{profile.height}</span>
                </div>
             </div>

             <div className="text-left space-y-3 bg-[#fffefb] p-4 rounded-2xl border border-gray-100 relative">
                {/* Deco Pin */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gray-200 border-2 border-white shadow-sm"></div>

                <div>
                   <span className="text-xs font-bold text-pink-400 tracking-widest">APPEARANCE</span>
                   <p className="text-gray-700 text-lg leading-tight">{profile.appearance}</p>
                </div>
                <div className="border-t border-dashed border-gray-200 pt-2">
                   <span className="text-xs font-bold text-blue-400 tracking-widest">PERSONALITY</span>
                   <p className="text-gray-700 text-lg leading-tight">{profile.personality}</p>
                </div>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileView;