import React, { useState, useEffect } from 'react';
import { ChevronLeft, Share2, ShieldCheck, RefreshCw } from 'lucide-react';
import { CURRENT_USER } from '../constants';

interface ReceiveMoneyProps {
  onBack: () => void;
}

const REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes in ms

const ReceiveMoney: React.FC<ReceiveMoneyProps> = ({ onBack }) => {
  const [qrData, setQrData] = useState('');
  const [timeLeft, setTimeLeft] = useState(REFRESH_INTERVAL);

  // Generate a "unique" token
  const generateToken = () => {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(7);
    const data = JSON.stringify({
      u: CURRENT_USER.name,
      t: timestamp,
      r: randomStr
    });
    return encodeURIComponent(data);
  };

  useEffect(() => {
    // Initial Generation
    setQrData(generateToken());

    // Interval for changing the code
    const codeInterval = setInterval(() => {
      setQrData(generateToken());
      setTimeLeft(REFRESH_INTERVAL);
    }, REFRESH_INTERVAL);

    // Interval for the progress bar countdown
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1000));
    }, 1000);

    return () => {
      clearInterval(codeInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const progressPercentage = (timeLeft / REFRESH_INTERVAL) * 100;
  const minutes = Math.floor(timeLeft / 60000);
  const seconds = Math.floor((timeLeft % 60000) / 1000);

  return (
    <div className="h-full flex flex-col animate-fade-in bg-slate-50 pb-24">
      {/* Header */}
      <div className="flex items-center mb-6 p-4">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} className="text-dark" />
        </button>
        <h2 className="text-lg font-bold ml-2 flex-1 text-center mr-10">
          Recevoir de l'argent
        </h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-xs flex flex-col items-center relative overflow-hidden">
          
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-primary font-bold text-xl mx-auto mb-3">
              {CURRENT_USER.name.charAt(0)}
            </div>
            <h3 className="font-bold text-dark text-lg">{CURRENT_USER.name}</h3>
            <p className="text-gray-400 text-xs">Scannez pour payer</p>
          </div>

          {/* QR Code Wrapper */}
          <div className="relative mb-6 p-2 border-2 border-dashed border-indigo-100 rounded-xl">
             <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}&color=1e1b4b&bgcolor=ffffff`} 
                alt="QR Code de paiement" 
                className="w-48 h-48 rounded-lg object-contain"
             />
             {/* Logo Overlay */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="bg-white p-1 rounded-full shadow-sm">
                 <ShieldCheck size={20} className="text-primary" />
               </div>
             </div>
          </div>

          {/* Timer Bar */}
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center text-[10px] text-gray-400 font-medium uppercase tracking-wider">
              <span className="flex items-center gap-1"><RefreshCw size={10} /> Actualisation auto</span>
              <span>{minutes}:{seconds.toString().padStart(2, '0')}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-linear"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-gray-400 max-w-[250px]">
          Ce QR code est sécurisé et change automatiquement toutes les 5 minutes pour protéger vos données.
        </p>

        <button className="mt-8 flex items-center space-x-2 text-primary font-semibold bg-indigo-50 px-6 py-3 rounded-xl hover:bg-indigo-100 transition">
          <Share2 size={18} />
          <span>Partager mon lien</span>
        </button>
      </div>
    </div>
  );
};

export default ReceiveMoney;