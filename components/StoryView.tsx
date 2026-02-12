import React from 'react';
import { Sparkles, Heart, Star } from 'lucide-react';

const StoryView: React.FC = () => {
  return (
    <div className="px-4 py-8 pb-32 max-w-lg mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-y2k-pink/30 -skew-x-12 -z-10 rounded-sm"></div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">My Diary</h1>
        <p className="text-gray-500 text-lg">무지개다리 너머에서 온 선물</p>
        <Sparkles className="absolute top-0 right-10 text-yellow-400 animate-pulse" />
      </div>

      <div className="space-y-6 relative">
        {/* Binder Rings */}
        <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-around py-4 z-10 -ml-2">
          {[1,2,3].map(i => (
             <div key={i} className="w-4 h-12 bg-gray-300 rounded-full border-r-2 border-gray-400 shadow-inner"></div>
          ))}
        </div>

        {/* Paper 1 */}
        <section className="bg-white ml-4 p-6 rounded-r-xl shadow-md border border-gray-200 relative transform rotate-1">
           <div className="absolute -top-3 -right-3 text-2xl">☁️</div>
           <h3 className="text-2xl font-bold text-gray-800 mb-2 border-b-2 border-dotted border-blue-200 inline-block">기적의 시작</h3>
           <p className="text-gray-600 leading-relaxed text-lg">
            무지개다리를 건너간 아이들이... 돌아왔다?! <br/>
            주인을 향한 사무치는 그리움이 하늘을 감동시켜 <strong className="bg-yellow-100 px-1">사람의 모습</strong>으로 돌아오게 되었다.
           </p>
        </section>

        {/* Paper 2 */}
        <section className="bg-[#fffdf0] ml-4 p-6 rounded-r-xl shadow-md border border-gray-200 relative transform -rotate-1">
           <div className="absolute -top-3 -right-3 text-2xl">☔</div>
           <h3 className="text-2xl font-bold text-gray-800 mb-2 border-b-2 border-dotted border-pink-200 inline-block">재회의 밤</h3>
           <p className="text-gray-600 leading-relaxed text-lg">
            비가 추적추적 내리던 밤.<br/>
            벨소리에 문을 열어보니...<br/>
            내 리트리버 <strong className="text-orange-500">‘하루’</strong>와 고등어 고양이 <strong className="text-slate-500">‘루나’</strong>가 서 있었다!
           </p>
        </section>

        {/* Note Card */}
        <section className="bg-gray-800 ml-4 p-6 rounded-xl shadow-lg text-white transform rotate-1 relative overflow-hidden">
          <Star className="absolute top-4 right-4 text-yellow-400 fill-current" />
          <p className="text-xl font-medium leading-relaxed italic opacity-90 font-sans">
            "기억은 그대로, 모습만 달라진 우리.<br/>
            행복한 기억만 가득 만들자!"
          </p>
          <div className="mt-4 flex justify-end">
             <span className="text-xs bg-white/20 px-2 py-1 rounded-full">From. Re:Connect</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StoryView;