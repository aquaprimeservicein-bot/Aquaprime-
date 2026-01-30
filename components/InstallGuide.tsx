
import React from 'react';
import { X, Share, PlusSquare, MoreVertical, Download, MonitorSmartphone, AlertCircle, ExternalLink } from 'lucide-react';

interface InstallGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

const InstallGuide: React.FC<InstallGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  return (
    <div className="fixed inset-0 bg-slate-900/90 z-[110] flex items-center justify-center p-6 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 shadow-2xl relative animate-in zoom-in-95 duration-300 overflow-y-auto max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center space-y-4 mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white mx-auto shadow-xl shadow-blue-200">
            <MonitorSmartphone size={32} />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight leading-none">Quick Install</h2>
            <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mt-2">Setup Aquaprime+ on your phone</p>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-xs font-medium text-slate-500 text-center leading-relaxed">
            For the best experience, add <span className="font-black text-slate-800">Aquaprime+</span> to your home screen:
          </p>

          <div className="space-y-3">
            {isIOS ? (
              <>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-blue-600">
                    <Share size={16} />
                  </div>
                  <p className="text-[11px] font-bold text-slate-700">1. Tap <span className="text-blue-600">Share</span> (Safari bottom bar)</p>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-blue-600">
                    <PlusSquare size={16} />
                  </div>
                  <p className="text-[11px] font-bold text-slate-700">2. Tap <span className="text-blue-600">Add to Home Screen</span></p>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-blue-600">
                    <MoreVertical size={16} />
                  </div>
                  <p className="text-[11px] font-bold text-slate-700">1. Tap the <span className="text-blue-600">3-dots menu</span> (Chrome top right)</p>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-blue-600">
                    <Download size={16} />
                  </div>
                  <p className="text-[11px] font-bold text-slate-700">2. Tap <span className="text-blue-600">Install App</span></p>
                </div>
              </>
            )}
          </div>

          <div className="bg-orange-50 p-5 rounded-[2rem] border border-orange-100 space-y-3">
             <div className="flex items-center gap-2 text-orange-600">
                <AlertCircle size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Still can't install?</span>
             </div>
             <ul className="space-y-2">
                <li className="text-[10px] font-bold text-orange-800 flex gap-2">
                   <div className="w-1 h-1 bg-orange-400 rounded-full mt-1 shrink-0" />
                   You MUST use <span className="underline">Chrome</span> (Android) or <span className="underline">Safari</span> (iPhone).
                </li>
                <li className="text-[10px] font-bold text-orange-800 flex gap-2">
                   <div className="w-1 h-1 bg-orange-400 rounded-full mt-1 shrink-0" />
                   If you are inside Facebook/Instagram, tap the '3 dots' and select <span className="font-black italic">"Open in Browser"</span> first.
                </li>
             </ul>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-8 py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all"
        >
          I'll try that
        </button>
      </div>
    </div>
  );
};

export default InstallGuide;
