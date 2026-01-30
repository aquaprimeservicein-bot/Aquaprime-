
import React, { useState, useEffect } from 'react';
import { UserProfile, UserSubscription, SubscriptionPlan } from '../types';
import { useNavigate } from 'react-router-dom';
import { Share2, Download, Droplet, Plus, Info, ShieldCheck, Smartphone, X, Zap, Camera } from 'lucide-react';
import QrModal from '../components/QrModal';
import InstallGuide from '../components/InstallGuide';

interface HomeProps {
  user: UserProfile;
  subscription: UserSubscription;
  plans: SubscriptionPlan[];
  deferredPrompt: any;
  setDeferredPrompt: (prompt: any) => void;
}

const Home: React.FC<HomeProps> = ({ user, subscription, plans, deferredPrompt, setDeferredPrompt }) => {
  const navigate = useNavigate();
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isInstallGuideOpen, setIsInstallGuideOpen] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    if (!isStandalone) {
      const timer = setTimeout(() => setShowInstallBanner(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      setIsInstallGuideOpen(true);
    }
  };

  const currentAppUrl = window.location.href.split('#')[0];

  const startDate = new Date(subscription.startDate);
  const endDate = new Date(subscription.endDate);
  const now = new Date();
  
  const diffTime = endDate.getTime() - now.getTime();
  const remainingDays = diffTime > 0 
    ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) 
    : Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  const plan = plans.find(p => p.id === subscription.planId);
  const totalDays = plan?.validityDays || 30;
  const progress = Math.min(100, Math.max(0, (remainingDays / totalDays) * 100));

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: 'Aquaprime+',
        text: `Hey! Experience the purity of Aquaprime+. Get 10 days bonus validity when you join using my link!`,
        url: currentAppUrl
      });
    } catch (err) {
      console.log('Share failed', err);
    }
  };

  return (
    <div className="p-6 space-y-6 flex flex-col min-h-screen">
      <div className="flex-grow space-y-6">
        {/* PREMIUM BRANDED LOGO HEADER */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-400/30 border-2 border-white/20">
                <Droplet size={28} className="fill-white text-white drop-shadow-md" />
              </div>
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-blue-600">
                <Plus size={16} className="text-blue-600 font-black" />
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-3xl font-black text-slate-900 tracking-tighter leading-none flex items-center italic">
                AQUAPRIME<span className="text-blue-600">+</span>
              </h1>
              <div className="flex items-center gap-1.5 mt-1">
                 <div className="w-4 h-[1.5px] bg-blue-600/30" />
                 <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.4em]">Advanced Purity</span>
              </div>
            </div>
          </div>
          
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm relative group">
             <div className="w-full h-full bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-sm uppercase">
               {user.name.charAt(0)}
             </div>
             {user.isAdmin && <ShieldCheck size={14} className="absolute -bottom-1 -right-1 text-slate-800 bg-white rounded-full" />}
          </div>
        </div>

        {/* Install App Banner */}
        {showInstallBanner && (
          <div className="bg-blue-600 rounded-3xl p-5 text-white flex items-center justify-between shadow-xl shadow-blue-200 animate-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Smartphone size={20} />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider">Install App</h3>
                <p className="text-[10px] opacity-80 font-medium">{deferredPrompt ? 'Quick setup available' : 'Add to home screen'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleInstallClick}
                className="bg-white text-blue-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg"
              >
                {deferredPrompt ? 'Install' : 'Add'}
              </button>
              <button onClick={() => setShowInstallBanner(false)} className="p-2 opacity-60">
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Live Vision Shortcut Card - NEW Deployment Feature */}
        <div 
          onClick={() => navigate('/help/ai', { state: { startLive: true } })}
          className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-[2.5rem] p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden group cursor-pointer active:scale-95 transition-all"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
            <Camera size={80} />
          </div>
          <div className="flex items-center gap-4">
             <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                <Zap size={28} className="fill-white" />
             </div>
             <div>
                <h3 className="text-lg font-black tracking-tight leading-tight">Emergency Support</h3>
                <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest mt-1">Start Live Visual Guide</p>
             </div>
          </div>
        </div>

        {/* Subscription Card */}
        <div className={`rounded-[2.5rem] p-8 shadow-sm border relative overflow-hidden transition-all duration-500 ${remainingDays > 0 ? 'bg-white border-slate-100' : 'bg-rose-50 border-rose-200'}`}>
          <div className="flex justify-between items-center mb-6 relative z-10">
            <h2 className={`text-xs font-black uppercase tracking-[0.25em] ${remainingDays > 0 ? 'text-slate-400' : 'text-rose-400'}`}>Current Validity</h2>
            <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm border ${remainingDays > 0 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-100 text-rose-600 border-rose-200 animate-pulse'}`}>
              {remainingDays > 0 ? 'Active System' : 'System Expired'}
            </div>
          </div>

          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-end">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <p className={`text-8xl font-black tracking-tighter transition-colors duration-500 ${remainingDays > 0 ? 'text-blue-600' : 'text-rose-600'}`}>
                    {remainingDays}
                  </p>
                  <span className={`text-sm font-black uppercase tracking-[0.3em] ${remainingDays > 0 ? 'text-blue-600/40' : 'text-rose-600/40'}`}>Days</span>
                </div>
                <p className={`text-[11px] font-black uppercase tracking-[0.15em] mt-1 italic ${remainingDays > 0 ? 'text-slate-400' : 'text-rose-400'}`}>
                  {remainingDays > 0 ? 'Until next recharge cycle' : 'Service overdue - recharge now'}
                </p>
              </div>
              <div className="text-right flex flex-col items-end">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1.5">Ends On</p>
                <p className="text-slate-900 text-sm font-black bg-slate-100 px-4 py-2.5 rounded-2xl border border-slate-200/50">
                  {formatDate(endDate)}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="w-full bg-slate-200/50 h-4 rounded-full overflow-hidden border border-slate-200/30">
                <div 
                  className={`${remainingDays > 0 ? 'bg-blue-600' : 'bg-rose-500'} h-full rounded-full transition-all duration-1000 ease-in-out shadow-inner`} 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
          <Droplet className={`absolute -right-16 -bottom-16 w-56 h-56 pointer-events-none rotate-12 transition-colors duration-500 ${remainingDays > 0 ? 'text-slate-50' : 'text-rose-100/50'}`} />
        </div>

        {/* Share Reward Card */}
        <div className="bg-slate-900 rounded-[2.5rem] p-9 shadow-2xl shadow-blue-900/20 flex flex-col items-center space-y-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
             <Plus size={80} className="text-white" />
          </div>
          <div className="text-center space-y-2 relative z-10">
            <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] italic">GET 10 DAYS BONUS</h3>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] leading-relaxed">Refer friends to experience pure water</p>
          </div>
          
          <div className="flex gap-4 w-full relative z-10">
            <button 
              onClick={() => setIsQrOpen(true)}
              className="flex-1 py-5 rounded-2xl bg-white/5 text-white border border-white/10 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <Download size={18} className="text-blue-400" />
              <span className="text-[10px] font-black uppercase tracking-widest">Get QR</span>
            </button>
            <button 
              onClick={handleShare}
              className="flex-1 py-5 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <Share2 size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest">Share App</span>
            </button>
          </div>
        </div>
      </div>

      <div className="py-14 flex flex-col items-center justify-center space-y-4 opacity-30">
        <p className="text-[10px] font-black italic text-slate-800 tracking-[0.6em] uppercase text-center">
          AQUAPRIME+ • PURE ADVANCED ESSENTIAL
        </p>
      </div>

      <QrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} url={currentAppUrl} />
      <InstallGuide isOpen={isInstallGuideOpen} onClose={() => setIsInstallGuideOpen(false)} />
    </div>
  );
};

export default Home;
