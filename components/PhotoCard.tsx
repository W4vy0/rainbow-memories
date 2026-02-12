import React from 'react';
import { Memory } from '../types';

interface PhotoCardProps {
  memory: Memory;
  onClick: (memory: Memory) => void;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ memory, onClick }) => {
  // Generate a random slight rotation for that scattered polaroid look
  const rotation = React.useMemo(() => Math.random() * 6 - 3, []);
  
  // Choose tape color based on character or random
  const tapeColor = memory.character === 'HARU' ? 'bg-orange-200' : memory.character === 'LUNA' ? 'bg-blue-200' : 'bg-pink-200';

  return (
    <div 
      onClick={() => onClick(memory)}
      className="break-inside-avoid mb-8 cursor-pointer group relative transition-transform duration-300 hover:-translate-y-1 hover:z-10"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Masking Tape */}
      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 ${tapeColor} opacity-80 shadow-sm z-20 transform -rotate-1 skew-x-6`}></div>

      {/* Polaroid Body */}
      <div className="bg-white p-3 pb-6 shadow-[2px_4px_12px_rgba(0,0,0,0.15)] rounded-sm border border-gray-100">
        <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 mb-2 border border-gray-50">
          <img 
            src={memory.imageUrl} 
            alt={memory.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-50 pointer-events-none"></div>
        </div>
        
        {/* Only Date - Handwritten style */}
        <div className="text-center pt-2">
          <span className="text-xl text-gray-600 font-bold font-sans tracking-widest handwriting-date">{memory.date}</span>
        </div>
      </div>
      
      {/* Cute Sticker Decoration (Randomly shown) */}
      {parseInt(memory.id.replace('m','')) % 3 === 0 && (
        <div className="absolute -bottom-3 -right-3 text-3xl drop-shadow-md transform rotate-12 z-20 hover:scale-125 transition-transform">
          {['✨', '🎀', '💖', '🌸'][parseInt(memory.id.replace('m','')) % 4]}
        </div>
      )}
    </div>
  );
};

export default PhotoCard;