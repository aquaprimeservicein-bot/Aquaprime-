
import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Ticket, HelpCircle, Phone, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { SUPPORT_PHONE, WHATSAPP_URL } from '../constants';

interface HelpDeskProps {
  isAdmin: boolean;
}

const HelpDesk: React.FC<HelpDeskProps> = ({ isAdmin }) => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Help Desk</h1>

      {/* AI Assistant Feature Card */}
      <Link 
        to="/help/ai"
        className="block bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-20 rotate-12 group-hover:rotate-0 transition-transform">
          <Sparkles size={100} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">New: AI Support</span>
          </div>
          <div>
            <h2 className="text-2xl font-black">Chat with AI</h2>
            <p className="text-xs font-medium opacity-80 mt-1">Instant answers for troubleshooting & more.</p>
          </div>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all">
            Start Conversation
          </button>
        </div>
      </Link>

      <div className="grid grid-cols-2 gap-4">
        <Link 
          to="/help/raise"
          className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-3 active:scale-95 transition-transform"
        >
          <div className="p-4 bg-orange-50 text-orange-500 rounded-2xl">
            <AlertTriangle size={32} />
          </div>
          <span className="text-sm font-bold text-gray-700">Raise a Request</span>
        </Link>

        <Link 
          to="/help/track"
          className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-3 active:scale-95 transition-transform"
        >
          <div className="p-4 bg-blue-50 text-blue-500 rounded-2xl">
            <Ticket size={32} />
          </div>
          <span className="text-sm font-bold text-gray-700">Track my tickets</span>
        </Link>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-3 active:scale-95 transition-transform">
          <div className="p-4 bg-purple-50 text-purple-500 rounded-2xl">
            <HelpCircle size={32} />
          </div>
          <span className="text-sm font-bold text-gray-700">FAQs</span>
        </div>

        {isAdmin && (
          <Link 
            to="/admin"
            className="bg-slate-800 p-6 rounded-3xl border border-gray-700 shadow-lg flex flex-col items-center text-center space-y-3 active:scale-95 transition-transform"
          >
            <div className="p-4 bg-slate-700 text-white rounded-2xl">
              <ShieldCheck size={32} />
            </div>
            <span className="text-sm font-bold text-white">Admin Dashboard</span>
          </Link>
        )}
      </div>

      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
            <Phone size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customer Support</p>
            <p className="text-xl font-black text-gray-800">📞 {SUPPORT_PHONE}</p>
          </div>
        </div>
        
        <a 
          href={WHATSAPP_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full bg-green-50 text-green-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-100 transition-colors"
        >
          <MessageCircle size={20} />
          WhatsApp Support
        </a>
      </div>
    </div>
  );
};

export default HelpDesk;
