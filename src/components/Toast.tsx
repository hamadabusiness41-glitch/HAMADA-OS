import React, { useEffect } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 animate-bounce transition-all duration-300">
      <div className="bg-stone-900 text-stone-100 px-5 py-3 rounded-full shadow-2xl flex items-center space-x-3 border border-rose-400/30">
        <Sparkles className="w-5 h-5 text-rose-300 animate-spin" />
        <span className="text-sm font-medium tracking-wide">{message}</span>
      </div>
    </div>
  );
};
