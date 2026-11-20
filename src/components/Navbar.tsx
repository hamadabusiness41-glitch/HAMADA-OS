import React from 'react';
import { ShoppingBag, User, Heart, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartItemCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  wishlistCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  activeTab,
  setActiveTab,
  wishlistCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md text-stone-100 border-b border-stone-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 p-0.5 flex items-center justify-center shadow-md">
            <div className="w-full h-full bg-stone-900 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-rose-300" />
            </div>
          </div>
          <div>
            <h1 className="font-serif text-xl tracking-wide font-bold bg-gradient-to-r from-rose-200 via-amber-100 to-white bg-clip-text text-transparent">
              Habbet Dalaa
            </h1>
            <p className="text-[10px] tracking-widest uppercase text-rose-300/80 font-medium">
              Boutique & Beauty Sanctuary
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            onClick={() => setActiveTab('shop')}
            className={`hidden md:flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === 'shop' ? 'bg-rose-900/40 text-rose-200 border border-rose-500/30' : 'text-stone-300 hover:text-white'
            }`}
          >
            Boutique
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`hidden md:flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === 'services' ? 'bg-rose-900/40 text-rose-200 border border-rose-500/30' : 'text-stone-300 hover:text-white'
            }`}
          >
            Sanctuary & Spa
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className="relative p-2.5 rounded-full bg-stone-800/80 hover:bg-stone-700 text-stone-200 transition-colors"
            title="Profile & Bookings"
          >
            <User className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('bag')}
            className="relative p-2.5 rounded-full bg-rose-950/60 hover:bg-rose-900/80 text-rose-200 border border-rose-500/30 transition-colors flex items-center space-x-1.5 px-3.5"
          >
            <ShoppingBag className="w-5 h-5 text-rose-300" />
            <span className="text-xs font-semibold">Bag</span>
            {cartItemCount > 0 && (
              <span className="ml-1 w-5 h-5 bg-rose-500 text-white rounded-full text-xs font-bold flex items-center justify-center shadow">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
