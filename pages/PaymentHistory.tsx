
import React from 'react';
import { PaymentRecord } from '../types';
import { ArrowLeft, Clock, CheckCircle2, XCircle, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PaymentHistoryProps {
  payments: PaymentRecord[];
}

const PaymentHistory: React.FC<PaymentHistoryProps> = ({ payments }) => {
  const navigate = useNavigate();

  return (
    <div className="p-6 pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Payment History</h1>
      </div>

      {payments.length === 0 ? (
        <div className="text-center py-20 opacity-40">
           <History size={48} className="mx-auto mb-4" />
           <p className="font-bold">No payments recorded yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {payments.map(p => (
            <div key={p.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex justify-between items-center">
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-blue-500 uppercase">{p.id} • {p.date}</p>
                  <h3 className="font-bold text-gray-800">{p.planName} Recharge</h3>
                  <div className="flex items-center gap-1.5">
                    {p.status === 'Success' && <CheckCircle2 size={12} className="text-green-500" />}
                    {p.status === 'Pending' && <Clock size={12} className="text-orange-500" />}
                    {p.status === 'Failed' && <XCircle size={12} className="text-red-500" />}
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${p.status === 'Success' ? 'text-green-500' : p.status === 'Pending' ? 'text-orange-500' : 'text-red-500'}`}>
                      {p.status}
                    </span>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-xl font-black text-slate-800">₹{p.amount}</p>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">{p.method}</p>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
