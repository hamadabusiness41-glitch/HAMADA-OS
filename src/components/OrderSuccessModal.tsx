import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle, Package, ArrowRight } from 'lucide-react';

interface OrderSuccessModalProps {
  orderNumber: string | null;
  onClose: () => void;
  onViewOrders: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  orderNumber,
  onClose,
  onViewOrders
}) => {
  useEffect(() => {
    if (!orderNumber) return;
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.error(e);
    }
  }, [orderNumber]);

  if (!orderNumber) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-stone-900 border border-rose-500/30 rounded-3xl shadow-2xl p-8 text-stone-100 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 p-1 mx-auto shadow-lg shadow-rose-900/40">
          <div className="w-full h-full bg-stone-900 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-rose-300" />
          </div>
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest text-rose-300 font-semibold px-3 py-1 rounded-full bg-rose-950/60 border border-rose-500/20">
            Order Confirmed
          </span>
          <h2 className="text-3xl font-serif font-bold text-white mt-3">Thank You for Your Order</h2>
          <p className="text-stone-300 text-sm mt-2">
            Your pamper order <span className="text-rose-300 font-semibold">{orderNumber}</span> has been securely placed and is being lovingly prepared with gift wrapping.
          </p>
        </div>

        <div className="bg-stone-800/60 p-4 rounded-2xl border border-stone-700/50 flex items-center justify-between text-left">
          <div className="flex items-center space-x-3">
            <Package className="w-6 h-6 text-amber-300" />
            <div>
              <p className="text-xs text-stone-400">Pamper Rewards Earned</p>
              <p className="font-bold text-white text-sm">+150 Loyalty Glow Points</p>
            </div>
          </div>
          <span className="text-xs text-rose-300 font-medium">VIP Tier</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => {
              onClose();
              onViewOrders();
            }}
            className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold flex items-center justify-center space-x-2 shadow-lg shadow-rose-900/30 transition-all"
          >
            <span>View My Orders</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="py-3.5 px-6 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
