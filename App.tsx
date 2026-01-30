
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Recharge from './pages/Recharge';
import HelpDesk from './pages/HelpDesk';
import Menu from './pages/Menu';
import AdminDashboard from './pages/AdminDashboard';
import RaiseRequest from './pages/RaiseRequest';
import TrackTickets from './pages/TrackTickets';
import Login from './pages/Login';
import ReferEarn from './pages/ReferEarn';
import PaymentHistory from './pages/PaymentHistory';
import TermsConditions from './pages/TermsConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AiAssistant from './pages/AiAssistant';
import BottomNav from './components/BottomNav';
import { UserSubscription, UserProfile, SupportTicket, TicketStatus, UserAccount, PaymentRecord, SubscriptionPlan } from './types';
import { SUBSCRIPTION_PLANS as INITIAL_PLANS } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>(INITIAL_PLANS);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  // Handle PWA installation prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  // Initialize state from localStorage or defaults
  const [accounts, setAccounts] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem('aquaprime_accounts');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'U-001',
        name: 'Wajeed Pasha',
        phoneNumber: '7996993969',
        address: 'Electronic City, Phase 1, Bangalore',
        joinedDate: '2025-10-15',
        subscription: {
          planId: '1-month',
          startDate: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(),
          endDate: new Date(new Date().setDate(new Date().getDate() + 20)).toISOString()
        }
      }
    ];
  });

  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem('aquaprime_payments');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'PAY-8821', userId: 'U-001', userName: 'Wajeed Pasha', amount: 499, planName: '1 Month', method: 'PhonePe', date: '2026-01-10', status: 'Success' }
    ];
  });

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem('aquaprime_tickets');
    if (saved) return JSON.parse(saved);
    return [];
  });

  // Persist state changes to localStorage
  useEffect(() => {
    localStorage.setItem('aquaprime_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('aquaprime_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('aquaprime_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const currentAccount = accounts.find(a => a.phoneNumber === user?.phoneNumber) || accounts[0];

  const handleLogin = (profile: UserProfile) => {
    if (profile.isAdmin) {
      setUser(profile);
      setIsLoggedIn(true);
      return;
    }

    const existing = accounts.find(a => a.phoneNumber === profile.phoneNumber);
    if (existing) {
      setUser({ ...profile, name: existing.name });
      setIsLoggedIn(true);
    } else {
      alert("Account not found. Please contact Aquaprime+ administration to register your device.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const handlePurchase = (planId: string) => {
    const isCustom = planId === 'custom-plan';
    const plan = isCustom 
      ? { price: currentAccount.customPrice!, validityDays: (currentAccount.customMonths || 1) * 30, name: 'Custom' }
      : plans.find(p => p.id === planId);
      
    if (!plan || !user) return;

    setAccounts(prev => prev.map(acc => {
      if (acc.phoneNumber === user.phoneNumber) {
        const currentEnd = new Date(acc.subscription.endDate);
        const newEnd = new Date(currentEnd.setDate(currentEnd.getDate() + plan.validityDays));
        return {
          ...acc,
          subscription: { ...acc.subscription, endDate: newEnd.toISOString() }
        };
      }
      return acc;
    }));

    setPayments(prev => [{
      id: `PAY-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentAccount.id,
      userName: user.name,
      amount: plan.price,
      planName: isCustom ? `${currentAccount.customMonths} Month Custom` : plan.name,
      method: 'UPI',
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    }, ...prev]);

    alert(`Recharge request submitted for ₹${plan.price}. Extension will reflect once payment is verified.`);
  };

  const handleAddExtraValidity = (userId: string, days: number) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === userId) {
        const currentEnd = new Date(acc.subscription.endDate);
        const newEnd = new Date(currentEnd.setDate(currentEnd.getDate() + days));
        return {
          ...acc,
          subscription: { ...acc.subscription, endDate: newEnd.toISOString() }
        };
      }
      return acc;
    }));
  };

  const handleAddUser = (name: string, phoneNumber: string, initialValidity: number, address: string) => {
    const newUser: UserAccount = {
      id: `U-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phoneNumber,
      address,
      joinedDate: new Date().toISOString().split('T')[0],
      subscription: {
        planId: '1-month',
        startDate: new Date().toISOString(),
        endDate: new Date(new Date().setDate(new Date().getDate() + initialValidity)).toISOString()
      }
    };
    setAccounts(prev => [...prev, newUser]);
  };

  const handleUpdatePlans = (updatedPlans: SubscriptionPlan[]) => {
    setPlans(updatedPlans);
  };

  const handleUpdateUserCustomPlan = (phoneNumber: string, price: number, months: number) => {
    setAccounts(prev => prev.map(acc => 
      acc.phoneNumber === phoneNumber ? { ...acc, customPrice: price, customMonths: months } : acc
    ));
  };

  const handleUpdatePaymentStatus = (paymentId: string, status: 'Success' | 'Pending' | 'Failed') => {
    setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status } : p));
  };

  const handleReferralBonus = () => {
    if (!user) return;
    handleAddExtraValidity(currentAccount.id, 10);
    alert("Referral successful! 10 Days bonus validity added to your account.");
  };

  const handleAddTicket = (ticket: Omit<SupportTicket, 'id' | 'customerName' | 'dateRaised' | 'status'>) => {
    if (!user) return;
    const newTicket: SupportTicket = {
      ...ticket,
      id: `T-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: user.name,
      dateRaised: new Date().toISOString().split('T')[0],
      status: TicketStatus.Open
    };
    setTickets([newTicket, ...tickets]);
  };

  const handleCloseTicket = (id: string) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: TicketStatus.Closed } : t));
  };

  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route path="*" element={<Login onLogin={handleLogin} />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50 pb-20 font-sans">
        <Routes>
          <Route 
            path="/" 
            element={<Home user={user!} subscription={currentAccount.subscription} plans={plans} deferredPrompt={deferredPrompt} setDeferredPrompt={setDeferredPrompt} />} 
          />
          <Route path="/recharge" element={<Recharge onPurchase={handlePurchase} plans={plans} customPrice={currentAccount?.customPrice} customMonths={currentAccount?.customMonths} />} />
          <Route path="/help" element={<HelpDesk isAdmin={user!.isAdmin} />} />
          <Route path="/help/raise" element={<RaiseRequest onSubmit={handleAddTicket} />} />
          <Route path="/help/track" element={<TrackTickets tickets={tickets.filter(t => t.customerName === user!.name)} />} />
          <Route path="/help/ai" element={<AiAssistant />} />
          <Route path="/admin" element={user!.isAdmin ? <AdminDashboard tickets={tickets} users={accounts} payments={payments} onCloseTicket={handleCloseTicket} onAddValidity={handleAddExtraValidity} plans={plans} onUpdatePlans={handleUpdatePlans} onUpdateUserCustomPlan={handleUpdateUserCustomPlan} onUpdatePaymentStatus={handleUpdatePaymentStatus} onAddUser={handleAddUser} /> : <Navigate to="/" />} />
          <Route path="/menu" element={<Menu user={user!} onLogout={handleLogout} installPrompt={deferredPrompt} />} />
          <Route path="/refer" element={<ReferEarn onRefer={handleReferralBonus} />} />
          <Route path="/payment-history" element={<PaymentHistory payments={payments.filter(p => p.userId === currentAccount.id)} />} />
          <Route path="/policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <BottomNav isAdmin={user!.isAdmin} />
      </div>
    </Router>
  );
};

export default App;
