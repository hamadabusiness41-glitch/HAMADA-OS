import React, { useState } from 'react';
import { CartItem, PROMO_CODES, getImageUrl } from '../types/catalog';
import { Trash2, ShoppingBag, Gift, Tag, ArrowRight, Check, CreditCard, Wallet, Truck } from 'lucide-react';

interface BagScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (item: CartItem, newQty: number) => void;
  onRemoveItem: (itemId: number) => void;
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onClearPromo: () => void;
  giftWrapped: boolean;
  onSetGiftWrapped: (enabled: boolean) => void;
  paymentMethod: string;
  onSetPaymentMethod: (method: string) => void;
  onPlaceOrder: (address: string) => void;
  defaultAddress: string;
  setActiveTab: (tab: string) => void;
}

export const BagScreen: React.FC<BagScreenProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  promoCode,
  onApplyPromo,
  onClearPromo,
  giftWrapped,
  onSetGiftWrapped,
  paymentMethod,
  onSetPaymentMethod,
  onPlaceOrder,
  defaultAddress,
  setActiveTab
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [addressInput, setAddressInput] = useState(defaultAddress || 'Al Wasl Road, Villa 42, Dubai');

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountRate = PROMO_CODES[promoCode.trim().toUpperCase()] || 0;
  const discountAmount = subtotal * discountRate;
  const giftWrapFee = giftWrapped && cartItems.length > 0 ? 4.0 : 0;
  const total = Math.max(0, subtotal - discountAmount + giftWrapFee);

  const paymentMethods = ['Cash on Delivery', 'Apple Pay', 'Credit Card'];

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6 pb-24 animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto text-rose-500 shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-3xl font-serif font-bold text-stone-900">Your Pamper Bag is Empty</h2>
          <p className="text-stone-500 text-sm mt-2 max-w-md mx-auto">
            Explore our boutique elixirs and silk loungewear to add luxurious self-care treasures to your collection.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('shop')}
          className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white font-bold text-sm shadow-lg shadow-rose-900/20 hover:from-rose-500 hover:to-amber-500 transition-all inline-flex items-center space-x-2"
        >
          <span>Explore Boutique</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-32 animate-fade-in">
      <div>
        <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold">Secure Checkout</span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">Your Pamper Bag</h1>
        <p className="text-stone-500 text-sm mt-1">{cartItems.reduce((acc, i) => acc + i.quantity, 0)} items curated for your ritual.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden divide-y divide-stone-100">
            {cartItems.map((item) => (
              <div key={item.id} className="p-5 flex items-center space-x-4">
                <img
                  src={getImageUrl(item.imageKey)}
                  alt={item.productName}
                  className="w-20 h-20 rounded-2xl object-cover bg-stone-100 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-stone-900 text-base truncate">{item.productName}</h3>
                  <p className="text-xs text-rose-600 font-medium mt-0.5">Option: {item.variant}</p>
                  <p className="text-sm font-bold text-stone-900 mt-1">${item.unitPrice.toFixed(2)}</p>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 bg-stone-50 rounded-xl p-1 border border-stone-200">
                    <button
                      onClick={() => onUpdateQuantity(item, Math.max(1, item.quantity - 1))}
                      className="w-7 h-7 rounded-lg bg-white hover:bg-stone-100 text-stone-700 font-bold flex items-center justify-center shadow-xs"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-stone-900">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-white hover:bg-stone-100 text-stone-700 font-bold flex items-center justify-center shadow-xs"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Gift Wrapping Toggle */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-stone-900 text-base">Signature Gift Wrapping</h4>
                <p className="text-xs text-stone-500">Includes velvet ribbon box and handwritten greeting card ($4.00)</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={giftWrapped}
                onChange={(e) => onSetGiftWrapped(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-600" />
            </label>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-3">
            <div className="flex items-center space-x-2 text-stone-800 font-serif font-bold text-base">
              <Truck className="w-5 h-5 text-rose-600" />
              <span>Delivery Address</span>
            </div>
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              placeholder="Enter villa, street, city..."
              className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-3">
            <h4 className="font-serif font-bold text-stone-900 text-base">Payment Method</h4>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods.map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => onSetPaymentMethod(method)}
                  className={`p-3.5 rounded-2xl border text-center transition-all ${
                    paymentMethod === method
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200 font-bold shadow-sm'
                      : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300 font-medium'
                  }`}
                >
                  <p className="text-xs">{method}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary & Checkout Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-6">
            <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-stone-100">Order Summary</h3>

            {/* Promo Code Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block">Promo Code</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={promoCode || promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="e.g. DALAA15"
                  disabled={Boolean(promoCode)}
                  className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 uppercase focus:outline-none focus:border-rose-500"
                />
                {promoCode ? (
                  <button
                    onClick={onClearPromo}
                    className="px-4 py-2.5 bg-rose-50 text-rose-600 rounded-xl font-bold text-xs hover:bg-rose-100 transition-colors"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onApplyPromo(promoInput);
                      setPromoInput('');
                    }}
                    className="px-4 py-2.5 bg-stone-900 text-white rounded-xl font-bold text-xs hover:bg-stone-800 transition-colors"
                  >
                    Apply
                  </button>
                )}
              </div>
              <p className="text-[11px] text-stone-400">Try codes: <span className="font-semibold text-rose-600">DALAA15</span>, <span className="font-semibold text-rose-600">WELCOME10</span></p>
            </div>

            <div className="space-y-3 pt-4 border-t border-stone-100 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-rose-600 font-medium">
                  <span>Discount ({promoCode})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              {giftWrapFee > 0 && (
                <div className="flex justify-between text-stone-600">
                  <span>Gift Wrapping</span>
                  <span className="font-semibold text-stone-900">${giftWrapFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Concierge Delivery</span>
                <span className="font-semibold text-emerald-600">Free</span>
              </div>
              <div className="flex justify-between text-lg font-serif font-bold text-stone-900 pt-3 border-t border-stone-100">
                <span>Total Investment</span>
                <span className="text-rose-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => onPlaceOrder(addressInput)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold flex items-center justify-center space-x-2 shadow-lg shadow-rose-900/30 transition-all"
            >
              <span>Place Secure Order</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
