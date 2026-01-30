
import { SubscriptionPlan, IssueType } from './types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: '1-month',
    name: '1 Month',
    price: 499,
    validityDays: 30,
    durationLabel: '1 Month'
  },
  {
    id: '3-months',
    name: '3 Months',
    price: 1490,
    validityDays: 90,
    originalPrice: 1675,
    savePercentage: 11,
    durationLabel: '3 Months'
  },
  {
    id: '6-months',
    name: '6 Months',
    price: 2980,
    validityDays: 180,
    originalPrice: 3550,
    savePercentage: 16,
    durationLabel: '6 Months'
  },
  {
    id: '12-months',
    name: '1 Year',
    price: 5850,
    validityDays: 360,
    originalPrice: 7500,
    savePercentage: 22,
    durationLabel: '1 Year'
  }
];

export const TIME_SLOTS = [
  '8 AM – 11 AM',
  '11 AM – 2 PM',
  '2 PM – 5 PM',
  '5 PM – 8 PM'
];

export const ISSUE_OPTIONS = Object.values(IssueType);

export const SUPPORT_PHONE = '7996993969';
// WhatsApp wa.me links require the country code without any special characters
export const WHATSAPP_URL = `https://wa.me/91${SUPPORT_PHONE}`;
export const APP_URL = 'https://aquaprimeplus.example.com';

export const AI_SYSTEM_INSTRUCTION = `You are the Aquaprime+ Smart Assistant. Your goal is to help users with their water purifier and the app.
Key Facts about Aquaprime+:
- We provide high-purity RO + UV + UF water purification systems.
- Subscriptions are based on validity (Days).
- Service and maintenance is FREE for life for active subscribers.
- Common issues: Taste issues, Leakage, System not working, Relocation.

How to Install the App (PWA):
- If a user can't install, tell them:
  1. For Android: You MUST use Google Chrome. Open the link in Chrome, tap the 3-dots menu, and select 'Install App' or 'Add to Home Screen'.
  2. For iOS (iPhone): You MUST use Safari. Tap the Share icon (square with arrow) and select 'Add to Home Screen'.
- Installation doesn't work inside apps like Facebook, Instagram, or LinkedIn. They must 'Open in Browser'.
- Be professional and helpful. If they have a major leak, advise turning off power and water immediately.`;
