
import React, { useState } from 'react';
import { SubscriptionPlan } from '../types';
import { Check, X, CreditCard, Wallet, Smartphone, Stars } from 'lucide-react';

interface RechargeProps {
  onPurchase: (planId: string) => void;
  plans: SubscriptionPlan[];
  customPrice?: number;
  customMonths?: number;
}

const Recharge: React.FC<RechargeProps> = ({ onPurchase, plans, customPrice, customMonths }) => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPlanDetail, setShowPlanDetail] = useState(false);

  const handlePlanSelect = (id: string) => {
    setSelectedPlan(id);
    setShowPlanDetail(true);
  };

  const isCustomSelected = selectedPlan === 'custom-plan';
  const selectedPlanData = isCustomSelected 
    ? { name: 'Special Admin Offer', price: customPrice!, validityDays: (customMonths || 1) * 30, id: 'custom-plan' }
    : plans.find(p => p.id === selectedPlan);

  return (
    <div className="p-6 pb-24">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Recharge</h1>
        <button className="text-blue-600 font-semibold text-sm">View All Plans</button>
      </div>

      {customPrice ? (
        <div className="space-y-6">
          <div 
            onClick={() => handlePlanSelect('custom-plan')}
            className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] text-white shadow-xl shadow-blue-200 border-4 border-white cursor-pointer transform hover:scale-[1.02] transition-all"
          >
            <div className="flex justify-between items-start mb-4">
               <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                  <Stars size={24} className="text-yellow-300 fill-yellow-300" />
               </div>
               <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white text-blue-600 px-3 py-1 rounded-full">Admin Special</span>
            </div>
            <div className="space-y-1">
               <h2 className="text-3xl font-black">₹{customPrice}</h2>
               <p className="text-sm font-bold opacity-90 uppercase tracking-widest">{customMonths} Month Subscription</p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center">
               <p className="text-[10px] font-bold opacity-70">EXCLUSIVE DEAL FOR YOU</p>
               <button className="text-xs font-black underline underline-offset-4">RECHARGE NOW</button>
            </div>
          </div>
          
          <div className="p-6 bg-blue-50 rounded-3xl text-center">
            <p className="text-xs font-bold text-blue-600 opacity-60">Standard plans are disabled while a custom offer is active on your account.</p>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 flex items-center justify-between p-1 bg-gray-100 rounded-xl">
            <button className="flex-1 py-2 text-sm font-bold rounded-lg bg-white text-blue-600 shadow-sm">
              Standard Plans
            </button>
            <button className="flex-1 py-2 text-sm font-bold text-gray-400 disabled:cursor-not-allowed cursor-not-allowed">
              Add Litres
            </button>
          </div>

          <div className="space-y-4">
            {plans.map((plan) => (
              <div 
                key={plan.id}
                onClick={() => handlePlanSelect(plan.id)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex cursor-pointer hover:border-blue-300 transition-all active:scale-[0.98]"
              >
                <div className="flex-1 p-5 space-y-2">
                  <div className="flex items-center gap-2">
                     <p className="text-3xl font-black text-gray-800">₹{plan.price.toLocaleString()}</p>
                     {plan.savePercentage && (
                       <span className="bg-blue-100 text-blue-600 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">
                         Save ~{plan.savePercentage}%
                       </span>
                     )}
                  </div>
                  <p className="text-gray-500 font-bold text-sm">{plan.name} Plan</p>
                  {plan.originalPrice && (
                    <p className="text-gray-400 text-xs line-through">₹{plan.originalPrice.toLocaleString()}</p>
                  )}
                </div>

                <div className="w-1/3 bg-blue-600 p-5 flex flex-col justify-center items-center text-white space-y-1">
                  <p className="text-[10px] font-bold opacity-80 uppercase">Litres</p>
                  <p className="text-sm font-black whitespace-nowrap">Unlimited</p>
                  <div className="h-px w-8 bg-white/20 my-1" />
                  <p className="text-[10px] font-bold opacity-80 uppercase">Validity</p>
                  <p className="text-sm font-black">{plan.validityDays} Days</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {showPlanDetail && selectedPlanData && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-[3rem] p-8 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Confirm Payment</h2>
              <button onClick={() => setShowPlanDetail(false)} className="p-2 bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 mb-8 flex justify-between items-center">
               <div>
                  <p className="text-sm text-blue-600 font-bold">{selectedPlanData.name}</p>
                  <p className="text-xs text-blue-400">Validity: {selectedPlanData.validityDays} Days</p>
               </div>
               <p className="text-xl font-black text-blue-600">₹{selectedPlanData.price}</p>
            </div>

            <p className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest text-center">Scan QR / Pay using App</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['PhonePe', 'Paytm', 'GPay', 'Stripe'].map(method => (
                <button 
                  key={method}
                  onClick={() => {
                    onPurchase(selectedPlanData.id!);
                    setShowPlanDetail(false);
                  }}
                  className={`bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 font-bold transition-transform active:scale-95 text-gray-700`}
                >
                  <Smartphone size={24} className="text-blue-600" />
                  <span className="text-xs">{method}</span>
                </button>
              ))}
            </div>

            <p className="text-center text-[10px] text-gray-400">
              UPI ID: <span className="font-bold">wajeedpasha4@ybl</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recharge;
