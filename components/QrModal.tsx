
import React from 'react';
import { X, Download, Share2 } from 'lucide-react';

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

const QrModal: React.FC<QrModalProps> = ({ isOpen, onClose, url }) => {
  if (!isOpen) return null;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}&margin=10&bgcolor=ffffff&color=2563eb`;

  const handleShare = async () => {
    try {
      await navigator.share({
        title: 'Aquaprime+',
        text: 'Get pure water with Aquaprime+! Scan this code to join.',
        url: url
      });
    } catch (err) {
      console.log('Share failed', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 z-[100] flex items-center justify-center p-6 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 shadow-2xl relative animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors border border-slate-100"
        >
          <X size={24} />
        </button>

        <div className="text-center space-y-2 mb-8">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Your App QR</h2>
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Scan to access Aquaprime+</p>
        </div>

        <div className="bg-blue-50 p-4 rounded-[2rem] border-4 border-blue-100 shadow-inner group relative">
          <img 
            src={qrUrl} 
            alt="App QR Code" 
            className="w-full h-auto rounded-2xl shadow-sm"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/40 backdrop-blur-[2px] rounded-2xl">
            <p className="text-[10px] font-black uppercase text-blue-700 bg-white px-4 py-2 rounded-full shadow-lg">Long press to save image</p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <p className="text-[10px] text-center text-slate-400 font-bold break-all">{url}</p>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => window.open(qrUrl, '_blank')}
              className="flex-1 py-4 bg-slate-50 text-slate-600 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all border border-slate-100"
            >
              <Download size={16} /> Save
            </button>
            <button 
              onClick={handleShare}
              className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-blue-200"
            >
              <Share2 size={16} /> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QrModal;
