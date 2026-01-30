
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Settings, Share2, Download, LogOut, Shield, ChevronRight, FileText, History, Info, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import QrModal from '../components/QrModal';
import InstallGuide from '../components/InstallGuide';

interface MenuProps {
  user: UserProfile;
  onLogout: () => void;
  installPrompt: any;
}

const Menu: React.FC<MenuProps> = ({ user, onLogout, installPrompt }) => {
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isInstallGuideOpen, setIsInstallGuideOpen] = useState(false);
  const currentAppUrl = window.location.href.split('#')[0];

  const handleInstallClick = () => {
    if (installPrompt) {
      installPrompt.prompt();
    } else {
      setIsInstallGuideOpen(true);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: 'Aquaprime+',
        text: 'Join Aquaprime+ for pure, healthy water.',
        url: currentAppUrl
      });
    } catch (err) {
      console.log('Share failed', err);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-800">Menu</h1>

      {/* User Info */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-black text-xl">
          {user.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-800">{user.name}</h3>
          <p className="text-sm font-medium text-gray-400">{user.phoneNumber}</p>
          {user.isAdmin && (
            <span className="text-[10px] font-black bg-slate-800 text-white px-2 py-0.5 rounded-md uppercase mt-1 inline-block">Administrator</span>
          )}
        </div>
      </div>

      {/* Options */}
      <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
        <button 
          onClick={handleInstallClick}
          className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-gray-50 text-blue-600"
        >
          <div className="flex items-center gap-4">
            <Smartphone size={20} />
            <span className="font-bold">Install to Home Screen</span>
          </div>
          <ChevronRight size={18} />
        </button>
        <Link to="/payment-history" className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-gray-50">
          <div className="flex items-center gap-4">
            <History className="text-gray-400" size={20} />
            <span className="font-bold text-gray-700">Payment History</span>
          </div>
          <ChevronRight className="text-gray-300" size={18} />
        </Link>
        <Link to="/policy" className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-gray-50">
          <div className="flex items-center gap-4">
            <Info className="text-gray-400" size={20} />
            <span className="font-bold text-gray-700">Privacy Policy</span>
          </div>
          <ChevronRight className="text-gray-300" size={18} />
        </Link>
        <Link to="/terms" className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-gray-50">
          <div className="flex items-center gap-4">
            <FileText className="text-gray-400" size={20} />
            <span className="font-bold text-gray-700">Terms & Conditions</span>
          </div>
          <ChevronRight className="text-gray-300" size={18} />
        </Link>
        {user.isAdmin && (
          <Link to="/admin" className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-gray-50 text-slate-800">
            <div className="flex items-center gap-4">
              <Shield size={20} />
              <span className="font-bold">System Management</span>
            </div>
            <ChevronRight size={18} />
          </Link>
        )}
        <button 
          onClick={onLogout}
          className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors text-red-500"
        >
          <div className="flex items-center gap-4">
            <LogOut size={20} />
            <span className="font-bold">Logout</span>
          </div>
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Share Section */}
      <div className="bg-blue-600 rounded-3xl p-8 text-white flex flex-col items-center space-y-6">
        <div className="text-center space-y-1">
          <h3 className="text-xl font-black">Share App</h3>
          <p className="text-xs text-blue-100 font-medium">Invite others to experience pure water</p>
        </div>
        
        <div className="p-4 bg-white rounded-2xl border-4 border-blue-400/30">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentAppUrl)}&color=2563eb`} 
            alt="Scan QR"
            className="w-40 h-40"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
           <button 
             onClick={() => setIsQrOpen(true)}
             className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-colors"
           >
              <Download size={18} />
              Save QR
           </button>
           <button 
             onClick={handleShare}
             className="bg-white text-blue-600 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-colors"
           >
              <Share2 size={18} />
              Share Link
           </button>
        </div>
      </div>

      <QrModal 
        isOpen={isQrOpen} 
        onClose={() => setIsQrOpen(false)} 
        url={currentAppUrl} 
      />
      <InstallGuide 
        isOpen={isInstallGuideOpen} 
        onClose={() => setIsInstallGuideOpen(false)} 
      />
    </div>
  );
};

export default Menu;
