
import React, { useState } from 'react';
import { SupportTicket, TicketStatus, IssueType, UserAccount, PaymentRecord, SubscriptionPlan } from '../types';
import { ArrowLeft, Search, Users, Ticket, CreditCard, CheckCircle, Calendar, Plus, X, User, Settings2, Edit3, DollarSign, RefreshCw, Clock, UserPlus, AlertCircle, Phone, Smartphone, UserCheck, Trash2, MapPin, Activity, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AdminDashboardProps {
  tickets: SupportTicket[];
  users: UserAccount[];
  payments: PaymentRecord[];
  plans: SubscriptionPlan[];
  onCloseTicket: (id: string) => void;
  onAddValidity: (userId: string, days: number) => void;
  onUpdatePlans: (plans: SubscriptionPlan[]) => void;
  onUpdateUserCustomPlan: (phone: string, price: number, months: number) => void;
  onUpdatePaymentStatus: (id: string, status: 'Success' | 'Pending' | 'Failed') => void;
  onAddUser: (name: string, phone: string, initialValidity: number, address: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  tickets, users, payments, plans, onCloseTicket, onAddValidity, onUpdatePlans, onUpdateUserCustomPlan, onUpdatePaymentStatus, onAddUser
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'tickets' | 'users' | 'payments' | 'plans' | 'health'>('tickets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [showValidityModal, setShowValidityModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  
  // Custom plan state
  const [customPricePhone, setCustomPricePhone] = useState('');
  const [customPriceAmount, setCustomPriceAmount] = useState('');
  const [customMonths, setCustomMonths] = useState('1');

  // Add User form state
  const [newUserName, setNewUserName] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserAddress, setNewUserAddress] = useState('');
  const [newUserValidity, setNewUserValidity] = useState('30');

  const filteredTickets = tickets.filter(t => 
    t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.phoneNumber.includes(searchQuery) ||
    u.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPayments = payments
    .filter(p => 
      p.userName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (a.status === 'Pending' && b.status !== 'Pending') return -1;
      if (a.status !== 'Pending' && b.status === 'Pending') return 1;
      return 0;
    });

  const pendingPaymentsCount = payments.filter(p => p.status === 'Pending').length;
  const pendingAmount = payments
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const handleAddDays = (days: number) => {
    if (selectedUserId) {
      onAddValidity(selectedUserId, days);
      setShowValidityModal(false);
      setSelectedUserId(null);
      alert(`Account validity updated!`);
    }
  };

  const handleSetCustomPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPricePhone && customPriceAmount && customMonths) {
      onUpdateUserCustomPlan(customPricePhone, parseInt(customPriceAmount), parseInt(customMonths));
      setCustomPricePhone('');
      setCustomPriceAmount('');
      setCustomMonths('1');
      alert('Special offer applied!');
    }
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserName && newUserPhone) {
      onAddUser(newUserName, newUserPhone, parseInt(newUserValidity), newUserAddress);
      setNewUserName('');
      setNewUserPhone('');
      setNewUserAddress('');
      setNewUserValidity('30');
      setShowAddUserModal(false);
      alert('User registered successfully!');
    }
  };

  return (
    <div className="p-6 pb-24">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-black text-slate-800">Admin Control</h1>
        </div>
        {activeTab === 'users' && (
          <button 
            onClick={() => setShowAddUserModal(true)}
            className="p-3.5 bg-blue-600 text-white rounded-2xl shadow-xl flex items-center gap-2 font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all"
          >
            <UserPlus size={16} />
            Add New
          </button>
        )}
      </div>

      <div className="flex bg-slate-200/50 p-1.5 rounded-3xl mb-8 overflow-x-auto scrollbar-hide">
        {['tickets', 'users', 'payments', 'plans', 'health'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`flex-1 min-w-[90px] py-4 rounded-2xl text-[10px] font-black transition-all capitalize uppercase tracking-[0.15em] ${activeTab === tab ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab !== 'plans' && activeTab !== 'health' && (
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`}
              className="w-full bg-white border border-slate-100 rounded-[1.5rem] py-5 pl-14 pr-6 text-sm font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}

        {/* Health Tab */}
        {activeTab === 'health' && (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                   <div className="flex items-center gap-2 text-emerald-500">
                      <Activity size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Server Uptime</span>
                   </div>
                   <p className="text-2xl font-black text-slate-800 tracking-tighter">99.98%</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                   <div className="flex items-center gap-2 text-blue-500">
                      <ShieldCheck size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Active Live API</span>
                   </div>
                   <p className="text-2xl font-black text-slate-800 tracking-tighter">Healthy</p>
                </div>
             </div>
             
             <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-6">
                <div className="flex justify-between items-center">
                   <h3 className="text-xs font-black uppercase tracking-[0.2em] text-blue-400">System Logs</h3>
                   <span className="text-[10px] bg-white/10 px-2 py-1 rounded-md text-white/50">Last 24h</span>
                </div>
                <div className="space-y-4">
                   {[
                     { msg: 'Live Support session completed (U-001)', time: '2 mins ago', status: 'OK' },
                     { msg: 'Database backup synchronized', time: '1 hour ago', status: 'OK' },
                     { msg: 'Payment Verification PAY-8821', time: '5 hours ago', status: 'OK' }
                   ].map((log, i) => (
                     <div key={i} className="flex justify-between items-start border-b border-white/5 pb-4">
                        <div className="space-y-1">
                           <p className="text-[11px] font-bold">{log.msg}</p>
                           <p className="text-[9px] text-white/40">{log.time}</p>
                        </div>
                        <span className="text-[9px] text-emerald-400 font-black">● {log.status}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <form onSubmit={handleSetCustomPlan} className="bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-5 shadow-2xl shadow-slate-200">
               <div className="flex items-center gap-3 mb-2">
                  <DollarSign size={20} className="text-blue-400" />
                  <h3 className="font-black uppercase text-[10px] tracking-[0.2em] text-blue-100">Apply Custom Price Deal</h3>
               </div>
               <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-500 uppercase px-1">Customer Phone</label>
                    <input 
                      type="tel" 
                      placeholder="e.g. 799699xxxx"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-bold placeholder:text-white/20 focus:outline-none focus:border-blue-500 transition-all"
                      value={customPricePhone}
                      onChange={(e) => setCustomPricePhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-500 uppercase px-1">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 399"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                        value={customPriceAmount}
                        onChange={(e) => setCustomPriceAmount(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-500 uppercase px-1">Months</label>
                      <input 
                        type="number" 
                        placeholder="e.g. 1"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-bold focus:outline-none focus:border-blue-500 transition-all"
                        value={customMonths}
                        onChange={(e) => setCustomMonths(e.target.value)}
                        required
                        min="1"
                      />
                    </div>
                  </div>
               </div>
               <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-blue-500/20 active:scale-95 transition-all">Submit Special Deal</button>
            </form>

            <div className="space-y-4">
              {filteredUsers.map(u => (
                <div key={u.id} className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex flex-col space-y-4 hover:shadow-md transition-all group">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 bg-blue-50 rounded-[1.25rem] flex items-center justify-center text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                        <UserCheck size={28} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xl font-black text-slate-900 leading-tight">{u.name}</h3>
                        <div className="flex items-center gap-2">
                          <Smartphone size={14} className="text-slate-400" />
                          <p className="text-base font-bold text-blue-600 tracking-tight">{u.phoneNumber}</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => { setSelectedUserId(u.id); setShowValidityModal(true); }}
                      className="p-4 bg-slate-50 text-slate-400 rounded-2xl border border-slate-100 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                    >
                      <Settings2 size={24} />
                    </button>
                  </div>
                  {u.address && (
                    <div className="bg-slate-50/50 p-4 rounded-2xl flex items-start gap-3 border border-slate-100">
                       <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
                       <p className="text-xs font-bold text-slate-600 leading-relaxed">{u.address}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other tabs as before... */}
        {activeTab === 'payments' && (
          <div className="space-y-4">
            {filteredPayments.map(p => (
              <div key={p.id} className={`bg-white rounded-[2.5rem] p-7 border shadow-sm space-y-5 transition-all ${p.status === 'Pending' ? 'border-orange-200 ring-2 ring-orange-50' : 'border-slate-50'}`}>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{p.id} • {p.date}</p>
                    <h3 className="text-lg font-black text-slate-800">{p.userName}</h3>
                    <p className="text-xs font-black text-blue-600 bg-blue-50 inline-block px-3 py-1 rounded-xl">₹{p.amount} • {p.planName}</p>
                  </div>
                  <div className="text-right space-y-4">
                    <span className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${p.status === 'Success' ? 'bg-green-100 text-green-600' : p.status === 'Pending' ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'}`}>
                      {p.status}
                    </span>
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => onUpdatePaymentStatus(p.id, 'Success')} className="w-12 h-12 flex items-center justify-center bg-green-50 text-green-600 rounded-2xl hover:bg-green-600 hover:text-white transition-all shadow-sm border border-green-100">
                        <CheckCircle size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="space-y-4">
            {filteredTickets.map(ticket => (
              <div key={ticket.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{ticket.id} • {ticket.dateRaised}</p>
                    <h3 className="text-lg font-black text-slate-800 mt-1">{ticket.customerName}</h3>
                    <div className="flex items-center gap-2 mt-2">
                       <AlertCircle size={14} className="text-orange-500" />
                       <span className="text-xs font-bold text-slate-600">{ticket.issueType}</span>
                    </div>
                  </div>
                </div>
                {ticket.status === TicketStatus.Open && (
                  <button onClick={() => onCloseTicket(ticket.id)} className="w-full py-4.5 bg-slate-900 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 active:scale-95 transition-all">
                    <CheckCircle size={18} /> Mark Task Done
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals... */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-6 backdrop-blur-md">
          <div className="bg-white w-full rounded-[3rem] p-10 max-w-md shadow-2xl animate-slide-up border border-slate-100">
            <div className="flex justify-between items-start mb-8">
              <h2 className="text-2xl font-black text-slate-800">New Account</h2>
              <button onClick={() => setShowAddUserModal(false)} className="p-3 bg-slate-50 rounded-2xl">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="space-y-6">
              <input type="text" placeholder="Name" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 px-6" value={newUserName} onChange={(e) => setNewUserName(e.target.value)} required />
              <input type="tel" placeholder="Phone" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 px-6" value={newUserPhone} onChange={(e) => setNewUserPhone(e.target.value)} required />
              <textarea placeholder="Address" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 px-6" value={newUserAddress} onChange={(e) => setNewUserAddress(e.target.value)} required />
              <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] mt-4 shadow-2xl shadow-blue-200">Create Account</button>
            </form>
          </div>
        </div>
      )}

      {showValidityModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-6 backdrop-blur-md">
          <div className="bg-white w-full rounded-[3rem] p-10 max-w-sm shadow-2xl">
            <h2 className="text-2xl font-black text-center mb-10">Adjust Days</h2>
            <div className="grid grid-cols-3 gap-4">
              {[-30, -7, 7, 30].map(d => (
                <button key={d} onClick={() => handleAddDays(d)} className={`py-5 rounded-[1.5rem] font-black text-xs ${d > 0 ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                  {d > 0 ? `+${d}d` : `${d}d`}
                </button>
              ))}
            </div>
            <button onClick={() => setShowValidityModal(false)} className="w-full py-5 bg-slate-50 text-slate-500 rounded-2xl font-black mt-10">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
