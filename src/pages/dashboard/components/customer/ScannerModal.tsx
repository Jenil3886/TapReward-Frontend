import React from 'react';
import { QrCode, X } from 'lucide-react';

interface ScannerModalProps {
  onClose: () => void;
}

export const ScannerModal: React.FC<ScannerModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b1b1d]/40 backdrop-blur-sm transition-all font-inter">
      <div className="w-full max-w-sm bg-white border border-outline-variant rounded-2xl shadow-2xl overflow-hidden text-left">
        <div className="p-5 border-b border-outline-variant flex items-center justify-between">
          <h3 className="text-label-md font-bold text-primary">Scan QR Code</h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Scan Target Frame */}
        <div className="p-8 bg-[#1b1b1d] text-center flex flex-col items-center justify-center">
          <div className="w-56 h-56 border-2 border-white/30 rounded-2xl p-4 flex items-center justify-center relative overflow-hidden">
            
            {/* Rounded Frame Corners */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-white rounded-tl-md" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-white rounded-tr-md" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-white rounded-bl-md" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-white rounded-br-md" />

            {/* Bouncing red scanning laser */}
            <div className="w-full h-1 bg-red-500/80 absolute top-0 left-0 animate-bounce shadow-[0_0_8px_red]" />
            
            <QrCode className="w-24 h-24 text-white/40 animate-pulse" />
          </div>
          
          <p className="text-label-sm text-slate-400 mt-6">Align customer QR code within the frame.</p>
        </div>

        <div className="p-4 bg-surface-container-low flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 border border-outline-variant bg-white hover:bg-surface-container rounded-lg text-label-sm font-bold text-primary transition-all shadow-sm active:scale-95"
          >
            Cancel Scan
          </button>
        </div>
      </div>
    </div>
  );
};
export default ScannerModal;
