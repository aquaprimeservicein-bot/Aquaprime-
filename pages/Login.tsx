
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Phone, Lock, LogIn, Droplet, Plus } from 'lucide-react';

interface LoginProps {
  onLogin: (profile: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdminMode) {
      if (adminId === 'aquaprime.in' && password === 'AQUAPRIME@2026') {
        onLogin({
          name: 'Administrator',
          phoneNumber: 'Admin',
          isAdmin: true
        });
      } else {
        alert("Invalid Admin Credentials");
      }
    } else {
      if (name.trim() && phone.trim().length >= 10) {
        onLogin({
          name,
          phoneNumber: phone,
          isAdmin: false
        });
      } else {
        alert("Please enter valid Name and Mobile Number");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 pb-12 font-sans">
      {/* Brand Header - Refined Premium Logo */}
      <div className="flex flex-col items-center mb-16 space-y-8">
        <div className="relative group transition-transform duration-700 hover:scale-110">
          <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-blue-300/40 rotate-6 group-hover:rotate-0 transition-transform">
            <Droplet size={56} className="fill-white drop-shadow-lg" />
          </div>
          <div className="absolute -top-4 -right-4 w-14 h-14 bg-white rounded-full flex items-center justify-center border-4 border-blue-600 shadow-xl">
             <Plus size={28} className="text-blue-600 font-black" />
          </div>
        </div>
        <div className="text-center space-y-1.5">
          <h1 className="text-5xl font-black text-blue-950 tracking-tighter uppercase italic leading-none">
            AQUAPRIME<span className="text-blue-600">+</span>
          </h1>
          <div className="flex items-center justify-center gap-3">
            <div className="h-0.5 w-10 bg-blue-600/20" />
            <p className="text-blue-600 font-black text-[10px] tracking-[0.5em] uppercase">Advanced Water System</p>
            <div className="h-0.5 w-10 bg-blue-600/20" />
          </div>
        </div>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-sm bg-white rounded-[3.5rem] p-10 shadow-2xl shadow-slate-300/50 border border-slate-100 animate-slide-up">
        <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mb-10 border border-slate-200/50">
          <button 
            onClick={() => setIsAdminMode(false)}
            className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!isAdminMode ? 'bg-white text-blue-600 shadow-md' : 'text-slate-400'}`}
          >
            User Login
          </button>
          <button 
            onClick={() => setIsAdminMode(true)}
            className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isAdminMode ? 'bg-white text-blue-600 shadow-md' : 'text-slate-400'}`}
          >
            Admin Panel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isAdminMode ? (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-3 tracking-widest">Full Name</label>
                <div className="relative">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input 
                    type="text" 
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-5 pl-16 pr-6 text-sm text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-3 tracking-widest">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input 
                    type="tel" 
                    placeholder="10-digit mobile"
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-5 pl-16 pr-6 text-sm text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <p className="text-[9px] text-slate-400 font-bold uppercase italic mt-2 ml-3">Login only available for registered devices</p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-3 tracking-widest">Admin Identifier</label>
                <div className="relative">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input 
                    type="text" 
                    placeholder="aquaprime.in"
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-5 pl-16 pr-6 text-sm text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    value={adminId}
                    onChange={(e) => setAdminId(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-3 tracking-widest">Secret Key</label>
                <div className="relative">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-5 pl-16 pr-6 text-sm text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </>
          )}

          <button 
            type="submit"
            className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-blue-700 active:scale-[0.98] transition-all shadow-xl shadow-blue-200 mt-8"
          >
            <LogIn size={20} />
            {isAdminMode ? 'Verify Admin' : 'Enter My Dashboard'}
          </button>
        </form>
      </div>

      {/* Footer Branding */}
      <div className="mt-auto pt-16 flex flex-col items-center space-y-4 opacity-30">
        <Droplet className="text-blue-500 fill-blue-500" size={20} />
        <p className="text-[10px] font-black italic text-slate-500 tracking-[0.6em] uppercase text-center">
          Purity • Technology • Life
        </p>
      </div>
    </div>
  );
};

export default Login;
