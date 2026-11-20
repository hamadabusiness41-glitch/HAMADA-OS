import React from 'react';
import { Home, Store, Sparkles, ShoppingBag, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartItemCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  cartItemCount
}) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shop', label: 'Boutique', icon: Store },
    { id: 'services', label: 'Sanctuary', icon: Sparkles },
    { id: 'bag', label: 'Bag', icon: ShoppingBag, badge: cartItemCount },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav aria-label="Bottom Navigation" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-stone-900/95 backdrop-blur-md border-t border-stone-800 shadow-lg pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center w-full h-full py-1 transition-colors ${
                isActive ? 'text-rose-300 font-semibold' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110 text-rose-400' : ''} transition-transform`} />
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-wide">{tab.label}</span>
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 bg-rose-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
