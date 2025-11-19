import React, { useEffect, useRef, useState } from 'react';
import { X, Camera, Zap } from 'lucide-react';

interface QRScannerProps {
  onClose: () => void;
  onScan: (data: string) => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onClose, onScan }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Impossible d'accéder à la caméra. Veuillez vérifier les permissions.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Simulation of scanning functionality since we don't have a heavy QR decoder library
  const handleSimulateScan = () => {
    // Simulate a short delay then success
    const mockData = "Simulation: User scanned";
    onScan(mockData);
  };

  return (
    <div className="fixed inset-0 bg-black z-[60] flex flex-col animate-fade-in">
      <div className="flex justify-between items-center p-4 absolute top-0 left-0 right-0 z-10">
        <h3 className="text-white font-bold text-lg">Scanner un code</h3>
        <button onClick={onClose} className="bg-white/20 p-2 rounded-full text-white">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black">
        {error ? (
          <div className="text-white text-center p-6">
            <Camera size={48} className="mx-auto mb-4 opacity-50" />
            <p>{error}</p>
            <button onClick={onClose} className="mt-4 bg-white text-black px-4 py-2 rounded-lg">Fermer</button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              onClick={handleSimulateScan} // Hidden trigger for demo
            />
            
            {/* Scanner Overlay */}
            <div className="relative w-64 h-64 border-2 border-white/50 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 border-[3px] border-primary rounded-3xl opacity-50"></div>
              {/* Scanning Line Animation */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary shadow-[0_0_20px_rgba(79,70,229,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
            </div>
            
            <div className="absolute bottom-24 text-center w-full px-6">
              <p className="text-white/80 text-sm mb-4">Placez le QR code dans le cadre</p>
              {/* Demo Helper Button */}
              <button 
                onClick={handleSimulateScan}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-xs flex items-center justify-center mx-auto gap-2 hover:bg-white/20 transition"
              >
                <Zap size={12} />
                <span>Simuler un scan (Démo)</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default QRScanner;