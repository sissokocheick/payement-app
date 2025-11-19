import React from 'react';
import { TRANSACTIONS } from '../constants';
import { TransactionType } from '../types';
import { CreditCard, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const Transactions: React.FC = () => {
  // Group by date (simplified for demo)
  const sorted = [...TRANSACTIONS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="pb-24 animate-fade-in">
      <h2 className="text-2xl font-bold text-dark mb-6">Historique</h2>
      
      <div className="space-y-2">
        {sorted.map((t) => (
          <div key={t.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between">
             <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  t.type === TransactionType.INCOME ? 'bg-green-50 text-green-600' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {t.type === TransactionType.INCOME ? <ArrowDownLeft size={24} /> : <ArrowUpRight size={24} />}
                </div>
                <div>
                  <h3 className="font-bold text-dark text-sm">{t.title}</h3>
                  <p className="text-xs text-gray-400">{t.category} • {new Date(t.date).toLocaleDateString('fr-FR')}</p>
                </div>
             </div>
             <div className="text-right">
                <span className={`font-bold text-sm ${t.type === TransactionType.INCOME ? 'text-green-600' : 'text-dark'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'}{t.amount.toFixed(2)} €
                </span>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transactions;
