import React from 'react';
import { X, Calendar, Tag, Heart } from 'lucide-react';
import { Memory } from '../types';

interface MemoryModalProps {
  memory: Memory | null;
  onClose: () => void;
}

const MemoryModal: React.FC<MemoryModalProps> = ({ memory, onClose }) => {
  if (!memory) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-white/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Card - Scrapbook Style */}
      <div className="relative w-full max-w-md bg-paper rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,0.1)] border-2 border-gray-100 overflow-hidden max-h-[85vh] flex flex-col animate-in fade-in zoom-in duration-300 transform rotate-1">
        
        {/* Header decoration */}
        <div className="h-4 bg-stripes-pink w-full border-b border-gray-100 bg-[length:10px_10px] bg-[linear-gradient(45deg,#ffb7b2_25%,transparent_25%,transparent_50%,#ffb7b2_50%,#ffb7b2_75%,transparent_75%,transparent)]"></div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white text-gray-400 hover:text-red-400 rounded-full border-2 border-gray-100 shadow-sm transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image Area */}
        <div className="p-4 pb-0 relative">
           <div className="bg-white p-2 border border-gray-200 shadow-sm rounded-sm transform -rotate-1">
              <img 
                src={memory.imageUrl} 
                alt={memory.title} 
                className="w-full aspect-square object-cover rounded-sm"
              />
           </div>
           {/* Sticker */}
           <div className="absolute top-2 left-2 text-3xl transform -rotate-12 drop-shadow-md">🎀</div>
        </div>

        {/* Content Scroll Area */}
        <div className="px-6 pb-6 pt-4 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-3xl font-bold text-gray-800">{memory.title}</h2>
            <div className="flex items-center gap-1 text-gray-400 text-sm font-sans bg-gray-100 px-2 py-1 rounded-full">
              <Calendar size={12} />
              {memory.date}
            </div>
          </div>

          {/* RP Content Text - Lined Paper Effect */}
          <div className="relative bg-white p-6 rounded-xl border border-blue-100 shadow-inner" style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E5E7EB 28px)',
            backgroundAttachment: 'local',
            lineHeight: '28px'
          }}>
            <div className="space-y-6 text-gray-700 text-lg font-medium">
            {memory.description.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line relative z-10">
                {paragraph.split('|').map((part, pIdx) => {
                  if (pIdx === 0 && paragraph.includes('|')) {
                    // Speaker Name styling
                    const isHaru = part.includes('하루');
                    const badgeColor = isHaru ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-600';
                    return (
                      <span key={pIdx} className={`inline-block mr-2 px-2 py-0 rounded-lg text-sm font-bold border-2 border-white shadow-sm -rotate-2 ${badgeColor}`}>
                        {part.trim()}
                      </span>
                    );
                  }
                  // Render bold/italic
                  const formatted = part.replace(/\*\*(.*?)\*\*/g, '<span class="text-pink-500 font-bold">$1</span>').replace(/\*(.*?)\*/g, '<span class="text-gray-400 text-sm">$1</span>');
                  return <span key={pIdx} dangerouslySetInnerHTML={{ __html: formatted }} />;
                })}
              </p>
            ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {memory.tags.map(tag => (
              <div key={tag} className="flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-sm font-bold border border-yellow-200 shadow-sm transform hover:scale-105 transition-transform">
                <Tag size={12} />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryModal;