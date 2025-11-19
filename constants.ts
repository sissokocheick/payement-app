import { Contact, Transaction, TransactionType } from './types';

export const CURRENT_USER = {
  name: 'Alex Dupont',
  balance: 2450.75,
  currency: '€'
};

export const CONTACTS: Contact[] = [
  { id: '1', name: 'Marie Curie', avatarUrl: 'https://picsum.photos/seed/marie/100/100', phone: '+33 6 12 34 56 78' },
  { id: '2', name: 'Louis Pasteur', avatarUrl: 'https://picsum.photos/seed/louis/100/100', phone: '+33 6 98 76 54 32' },
  { id: '3', name: 'Victor Hugo', avatarUrl: 'https://picsum.photos/seed/victor/100/100', phone: '+33 6 11 22 33 44' },
  { id: '4', name: 'Sophie Germain', avatarUrl: 'https://picsum.photos/seed/sophie/100/100', phone: '+33 6 55 66 77 88' },
  { id: '5', name: 'Antoine Lavoisier', avatarUrl: 'https://picsum.photos/seed/antoine/100/100', phone: '+33 6 99 88 77 66' },
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    title: 'Carrefour Market',
    amount: 45.20,
    date: '2024-05-20T14:30:00',
    type: TransactionType.EXPENSE,
    category: 'Courses',
    avatarUrl: 'https://picsum.photos/seed/shop/100/100'
  },
  {
    id: 't2',
    title: 'Virement reçu - Salaire',
    amount: 2100.00,
    date: '2024-05-01T09:00:00',
    type: TransactionType.INCOME,
    category: 'Salaire',
    avatarUrl: 'https://picsum.photos/seed/bank/100/100'
  },
  {
    id: 't3',
    title: 'Uber Trip',
    amount: 15.50,
    date: '2024-05-18T23:15:00',
    type: TransactionType.EXPENSE,
    category: 'Transport',
    avatarUrl: 'https://picsum.photos/seed/car/100/100'
  },
  {
    id: 't4',
    title: 'Remboursement Marie',
    amount: 25.00,
    date: '2024-05-15T10:00:00',
    type: TransactionType.INCOME,
    category: 'Transfert',
    avatarUrl: 'https://picsum.photos/seed/marie/100/100'
  },
  {
    id: 't5',
    title: 'Netflix',
    amount: 13.49,
    date: '2024-05-14T10:00:00',
    type: TransactionType.EXPENSE,
    category: 'Divertissement',
    avatarUrl: 'https://picsum.photos/seed/movie/100/100'
  },
  {
    id: 't6',
    title: 'Restaurant Le Gourmet',
    amount: 85.00,
    date: '2024-05-12T20:00:00',
    type: TransactionType.EXPENSE,
    category: 'Restaurant',
    avatarUrl: 'https://picsum.photos/seed/food/100/100'
  },
  {
    id: 't7',
    title: 'Spotify',
    amount: 9.99,
    date: '2024-05-10T10:00:00',
    type: TransactionType.EXPENSE,
    category: 'Divertissement',
    avatarUrl: 'https://picsum.photos/seed/music/100/100'
  }
];
