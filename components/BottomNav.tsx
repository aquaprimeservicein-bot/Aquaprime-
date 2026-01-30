
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FileText, IndianRupee, PhoneCall, Grid, ShieldCheck } from 'lucide-react';

interface BottomNavProps {
  isAdmin?: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ isAdmin }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around h-20 px-4 z-50">
      <NavLink 
        to="/" 
        className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <Home size={24} />
        <span className="text-[10px] font-bold">Home</span>
      </NavLink>

      <NavLink 
        to="/recharge" 
        className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <FileText size={24} />
        <span className="text-[10px] font-bold">Recharge</span>
      </NavLink>

      <NavLink 
        to={isAdmin ? "/admin" : "/refer"} 
        className="flex flex-col items-center justify-center -mt-10"
      >
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white ${isAdmin ? 'bg-slate-800 shadow-slate-200' : 'bg-blue-600 shadow-blue-200'}`}>
          {isAdmin ? <ShieldCheck size={28} /> : <IndianRupee size={28} />}
        </div>
        <span className="text-[10px] font-bold text-gray-400 mt-1">{isAdmin ? 'Admin' : 'Refer'}</span>
      </NavLink>

      <NavLink 
        to="/help" 
        className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <PhoneCall size={24} />
        <span className="text-[10px] font-bold">Support</span>
      </NavLink>

      <NavLink 
        to="/menu" 
        className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <Grid size={24} />
        <span className="text-[10px] font-bold">Menu</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
