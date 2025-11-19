import React, { useState } from 'react';
import { ChevronLeft, Search, CheckCircle, User, QrCode } from 'lucide-react';
import { Contact } from '../types';
import { CONTACTS } from '../constants';
import QRScanner from './QRScanner';

interface SendMoneyProps {
  onBack: () => void;
}

const SendMoney: React.FC<SendMoneyProps> = ({ onBack }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Select Contact, 2: Amount, 3: Success
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [amount, setAmount] = useState<string>('');
  const [showScanner, setShowScanner] = useState(false);

  const handleContactSelect = (contact: Contact) => {
    setSelectedContact(contact);
    setStep(2);
  };

  const handleSend = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    // Simulate API call
    setTimeout(() => {
      setStep(3);
    }, 800);
  };

  const handleAmountInput = (val: string) => {
    if (val === '.' && amount.includes('.')) return;
    setAmount((prev) => {
        if (val === 'backspace') return prev.slice(0, -1);
        // Limit decimals to 2
        if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
        return prev + val;
    });
  };

  const handleScanSuccess = (data: string) => {
    // In a real app, we would parse `data` to find the user ID.
    // For this demo, we'll just select a random contact to simulate finding the person.
    setShowScanner(false);
    const randomContact = CONTACTS[0]; // Simulate finding Marie Curie
    handleContactSelect(randomContact);
  };

  if (step === 3) {
    return (
      <div className="h-full flex flex-col items-center justify-center animate-fade-in pb-20">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce-small">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-dark mb-2">Envoyé !</h2>
        <p className="text-gray-500 text-center mb-8">
          Vous avez envoyé <span className="font-bold text-dark">{amount} €</span> <br/> à {selectedContact?.name}.
        </p>
        <button 
          onClick={onBack}
          className="bg-gray-100 text-dark font-bold py-3 px-8 rounded-xl hover:bg-gray-200 transition"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 h-full flex flex-col animate-fade-in relative">
      {/* Scanner Modal */}
      {showScanner && (
        <QRScanner 
          onClose={() => setShowScanner(false)} 
          onScan={handleScanSuccess}
        />
      )}

      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={step === 1 ? onBack : () => setStep(1)} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} className="text-dark" />
        </button>
        <h2 className="text-lg font-bold ml-2 flex-1 text-center mr-10">
          {step === 1 ? 'Choisir un destinataire' : 'Montant'}
        </h2>
      </div>

      {step === 1 && (
        <>
          <div className="relative mb-6 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Nom, téléphone..." 
                className="w-full bg-gray-100 py-3 pl-10 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button 
              onClick={() => setShowScanner(true)}
              className="bg-indigo-50 p-3 rounded-xl text-primary hover:bg-indigo-100 transition"
            >
              <QrCode size={24} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Contacts récents</h3>
            <div className="grid grid-cols-4 gap-4 mb-6">
              {CONTACTS.slice(0, 4).map(contact => (
                <button key={contact.id} onClick={() => handleContactSelect(contact)} className="flex flex-col items-center space-y-2">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-transparent hover:border-primary transition">
                    <img src={contact.avatarUrl} alt={contact.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs text-center text-gray-600 font-medium truncate w-full">{contact.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tous les contacts</h3>
            <div className="space-y-2">
              {CONTACTS.map(contact => (
                <button 
                  key={contact.id} 
                  onClick={() => handleContactSelect(contact)}
                  className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-primary flex items-center justify-center">
                    {contact.avatarUrl ? <img src={contact.avatarUrl} className="w-10 h-10 rounded-full" /> : <User size={20} />}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-dark">{contact.name}</p>
                    <p className="text-xs text-gray-400">{contact.phone}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {step === 2 && selectedContact && (
        <div className="flex flex-col h-full">
          <div className="flex flex-col items-center mb-8">
             <img src={selectedContact.avatarUrl} alt={selectedContact.name} className="w-16 h-16 rounded-full mb-3 border-2 border-white shadow-md" />
             <p className="text-gray-500 text-sm">Envoyer à <span className="font-bold text-dark">{selectedContact.name}</span></p>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center mb-8">
            <div className="flex items-end">
              <span className="text-5xl font-bold text-dark tracking-tighter">{amount || '0'}</span>
              <span className="text-3xl font-medium text-gray-400 mb-1 ml-1">€</span>
            </div>
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button 
                key={num} 
                onClick={() => handleAmountInput(num.toString())}
                className="h-14 rounded-xl bg-white shadow-sm border border-gray-100 text-xl font-bold text-dark active:bg-gray-50"
              >
                {num}
              </button>
            ))}
            <button onClick={() => handleAmountInput('.')} className="h-14 rounded-xl bg-white shadow-sm border border-gray-100 text-xl font-bold text-dark">.</button>
            <button onClick={() => handleAmountInput('0')} className="h-14 rounded-xl bg-white shadow-sm border border-gray-100 text-xl font-bold text-dark">0</button>
            <button onClick={() => handleAmountInput('backspace')} className="h-14 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-dark">
              <ChevronLeft size={24} />
            </button>
          </div>

          <button 
            onClick={handleSend}
            disabled={!amount || parseFloat(amount) === 0}
            className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg shadow-indigo-200 transition transform active:scale-95 ${(!amount || parseFloat(amount) === 0) ? 'bg-gray-300' : 'bg-primary'}`}
          >
            Confirmer l'envoi
          </button>
        </div>
      )}
    </div>
  );
};

export default SendMoney;