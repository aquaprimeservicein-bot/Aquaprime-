
import React from 'react';
import { Gift, Share2, Copy, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ReferEarnProps {
  onRefer: () => void;
}

const ReferEarn: React.FC<ReferEarnProps> = ({ onRefer }) => {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-8 pb-24">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Refer & Earn</h1>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2.5rem] p-8 text-white text-center space-y-6 shadow-xl shadow-blue-200">
        <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-2 backdrop-blur-sm">
           <Gift size={40} className="text-white" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black italic tracking-tighter uppercase">GET 10 DAYS FREE</h2>
          <p className="text-sm font-medium opacity-80 leading-relaxed">
            Invite your friends to Aquaprime+ and get <span className="font-black underline">10 Days</span> extra validity for <span className="font-black">BOTH</span> of you!
          </p>
        </div>
        
        <div className="bg-white/10 rounded-2xl p-4 flex justify-between items-center border border-white/20">
          <p className="text-lg font-black tracking-widest">AQUAPRIME100</p>
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <Copy size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center">How it works</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto font-black">1</div>
            <p className="text-[10px] font-bold text-gray-600 uppercase">Share Link</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto font-black">2</div>
            <p className="text-[10px] font-bold text-gray-600 uppercase">Friend Joins</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto font-black">3</div>
            <p className="text-[10px] font-bold text-gray-600 uppercase">Earn Bonus</p>
          </div>
        </div>
      </div>

      <button 
        onClick={onRefer}
        className="w-full py-5 bg-blue-600 text-white rounded-[2rem] font-black text-sm flex items-center justify-center gap-3 shadow-lg shadow-blue-200 transition-transform active:scale-95"
      >
        <Share2 size={20} />
        SHARE NOW
      </button>
    </div>
  );
};

export default ReferEarn;
