import React from 'react';
import { ArrowUpRight, ArrowDownLeft, CreditCard, QrCode } from 'lucide-react';
import { CURRENT_USER, TRANSACTIONS } from '../constants';
import { AppView, TransactionType } from '../types';

interface DashboardProps {
  onChangeView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onChangeView }) => {
  const recentTransactions = TRANSACTIONS.slice(0, 4);

  return (
    <div className="space-y-6 pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-gray-500 text-sm font-medium">Bonjour,</h1>
          <h2 className="text-2xl font-bold text-dark">{CURRENT_USER.name.split(' ')[0]}</h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-primary font-bold">
          {CURRENT_USER.name.charAt(0)}
        </div>
      </div>

      {/* Balance Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-purple-600 p-6 text-white shadow-xl shadow-indigo-200">
        <div className="relative z-10">
          <p className="text-indigo-100 text-sm font-medium mb-1">Solde total</p>
          <h3 className="text-4xl font-bold tracking-tight mb-6">
            {CURRENT_USER.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} {CURRENT_USER.currency}
          </h3>
          <div className="flex space-x-4">
            <button 
              onClick={() => onChangeView(AppView.SEND)}
              className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl transition"
            >
              <ArrowUpRight size={18} />
              <span className="text-sm font-semibold">Envoyer</span>
            </button>
            <button 
              onClick={() => onChangeView(AppView.RECEIVE)}
              className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl transition"
            >
              <QrCode size={18} />
              <span className="text-sm font-semibold">Recevoir</span>
            </button>
          </div>
        </div>
        {/* Abstract Circles Background */}
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-indigo-900/20 rounded-full blur-xl"></div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
          <div className="p-2 bg-green-50 text-green-600 rounded-lg">
            <ArrowDownLeft size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-400">Revenus (Mois)</p>
            <p className="text-sm font-bold text-gray-800">+2 125,00 €</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
          <div className="p-2 bg-red-50 text-red-600 rounded-lg">
            <ArrowUpRight size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-400">Dépenses (Mois)</p>
            <p className="text-sm font-bold text-gray-800">-1 430,20 €</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-dark">Transactions récentes</h3>
          <button 
            onClick={() => onChangeView(AppView.HISTORY)}
            className="text-primary text-sm font-medium hover:text-indigo-700"
          >
            Voir tout
          </button>
        </div>
        <div className="space-y-3">
          {recentTransactions.map((t) => (
            <div key={t.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === TransactionType.INCOME ? 'bg-green-100' : 'bg-gray-100'}`}>
                  {t.avatarUrl ? (
                    <img src={t.avatarUrl} alt={t.title} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <CreditCard size={18} className="text-gray-500" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{t.title}</p>
                  <p className="text-xs text-gray-400">{t.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${t.type === TransactionType.INCOME ? 'text-green-600' : 'text-gray-900'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'}{t.amount.toLocaleString('fr-FR')} €
                </p>
                <p className="text-[10px] text-gray-400">
                  {new Date(t.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;