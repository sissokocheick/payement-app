export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  type: TransactionType;
  category: string; // e.g., 'Food', 'Transport', 'Salary'
  avatarUrl?: string;
}

export interface Contact {
  id: string;
  name: string;
  avatarUrl: string;
  phone: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SEND = 'SEND',
  HISTORY = 'HISTORY',
  ASSISTANT = 'ASSISTANT',
  RECEIVE = 'RECEIVE'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}