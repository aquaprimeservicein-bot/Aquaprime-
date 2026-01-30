
import React from 'react';
import { ArrowLeft, ScrollText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TermsConditions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 pb-24 max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Terms & Conditions</h1>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm space-y-6 text-sm text-gray-600 leading-relaxed">
        <div className="flex items-center gap-3 text-blue-600">
           <ScrollText size={24} />
           <span className="font-black uppercase tracking-widest text-xs">Agreement</span>
        </div>
        
        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">1. Subscription Service</h2>
          <p>By using Aquaprime+, you agree to subscribe to our water purification service. The purifier remains the property of Aquaprime+ unless stated otherwise. Your subscription grants you access to purified water based on your selected plan.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">2. Payment & Validity</h2>
          <p>Subscription validity starts from the date of activation. Payments are non-refundable. If validity expires, the device may be remotely disabled until a successful recharge is performed. Expired days are tracked and will be adjusted upon next recharge.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">3. Maintenance & Repair</h2>
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <p className="font-black text-blue-800 mb-1">FREE LIFETIME SERVICE</p>
            <p className="text-blue-700/80">Service and maintenance for your Aquaprime+ system is <strong>free for lifetime</strong>. There are <strong>no extra charges</strong> for routine checkups, filter cleanings, or technical support visits as long as you have an active relationship with us.</p>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">4. Device Relocation</h2>
          <p>Moving the device to a new address must be informed to Aquaprime+ via the relocation request in the Help Desk. Unauthorized relocation may lead to service suspension.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">5. Termination</h2>
          <p>You may cancel your subscription at any time. However, pre-paid amounts will not be refunded. Aquaprime+ reserves the right to terminate service for non-payment or breach of terms.</p>
        </section>

        <p className="text-[10px] text-center pt-6 opacity-60">Last updated: February 2026</p>
      </div>
    </div>
  );
};

export default TermsConditions;
