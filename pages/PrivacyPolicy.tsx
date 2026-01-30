
import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 pb-24 max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Privacy Policy</h1>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm space-y-6 text-sm text-gray-600 leading-relaxed">
        <div className="flex items-center gap-3 text-blue-600">
           <ShieldCheck size={24} />
           <span className="font-black uppercase tracking-widest text-xs">Your Data</span>
        </div>
        
        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">1. Information We Collect</h2>
          <p>We collect your name and mobile number during registration to identify your account and provide service updates. We also log your subscription history and service requests.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">2. How We Use Data</h2>
          <p>Your data is used to manage recharges, schedule technician visits, and send reminders about validity expiration. It helps us provide a seamless maintenance experience.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">3. Data Sharing</h2>
          <p>We do not sell your personal data. We share only necessary details with payment gateways (e.g., UPI ID) and authorized service technicians for maintenance visits.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">4. Security</h2>
          <p>We implement robust security measures to protect your information from unauthorized access. Only authorized Aquaprime+ staff can access user records for administrative purposes.</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-gray-800">5. Your Rights</h2>
          <p>You have the right to view your account data and request corrections. You can contact support if you wish to close your account and delete your personal records.</p>
        </section>

        <p className="text-[10px] text-center pt-6 opacity-60">Last updated: January 2026</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
