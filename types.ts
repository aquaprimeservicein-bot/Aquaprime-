
export enum IssueType {
  TasteIssue = 'Taste issue',
  Leakage = 'Leakage',
  Relocation = 'Relocation',
  NotWorking = 'Not working'
}

export enum TicketStatus {
  Open = 'Open',
  Closed = 'Closed'
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  validityDays: number;
  originalPrice?: number;
  savePercentage?: number;
  durationLabel: string;
}

export interface UserSubscription {
  planId: string;
  startDate: string;
  endDate: string;
}

export interface SupportTicket {
  id: string;
  customerName: string;
  issueType: IssueType;
  timeSlot: string;
  date: string;
  dateRaised: string;
  status: TicketStatus;
}

export interface UserProfile {
  name: string;
  phoneNumber: string;
  isAdmin: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  phoneNumber: string;
  address?: string; // New field for customer address
  subscription: UserSubscription;
  joinedDate: string;
  customPrice?: number; // Admin set custom price override
  customMonths?: number; // Admin set custom validity override
}

export interface PaymentRecord {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  planName: string;
  method: string;
  date: string;
  status: 'Success' | 'Pending' | 'Failed';
}
