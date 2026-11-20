import React, { useState } from 'react';
import { Product, getImageUrl } from '../types/catalog';
import { X, Star, ShoppingBag, Check, Heart } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string, isService: boolean, saved: boolean) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist
}) => {
  if (!product) return null;

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden text-stone-100 flex flex-col max-h-[90vh]">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-900/9iv">
          <div className="flex items-center space-x-2">
            <span className="text-xs uppercase tracking-widest text-rose-300 font-semibold px-2.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/20">
              {product.category}
            </span>
            {product.isBundle && (
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold px-2.5 py-1 rounded-full bg-amber-950/60 border border-amber-500/20">
                Gift Set
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-800 shadow-inner">
              <img
                src={getImageUrl(product.imageKey)}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => onToggleWishlist(product.id, false, isWishlisted)}
                className={`absolute top-3 right-3 p-3 rounded-full shadow-md backdrop-blur-md transition-colors ${
                  isWishlisted ? 'bg-rose-500 text-white' : 'bg-stone-900/60 text-stone-300 hover:text-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-rose-300 font-medium">{product.subtitle}</p>
                <h2 className="text-2xl font-serif font-bold text-white mt-1">{product.name}</h2>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 bg-stone-800 px-2.5 py-1 rounded-lg text-amber-300 text-sm font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-xs text-stone-400">({product.reviewCount} client reviews)</span>
              </div>

              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-bold text-rose-200">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-stone-500 line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">{product.description}</p>
            </div>
          </div>

          {/* Key Notes */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">Key Ingredients & Notes</h4>
            <div className="flex flex-wrap gap-2">
              {product.keyNotes.map((note, idx) => (
                <span key={idx} className="bg-stone-800 text-stone-200 text-xs px-3 py-1.5 rounded-full border border-stone-700">
                  ✦ {note}
                </span>
              ))}
            </div>
          </div>

          {/* Variants */}
          {product.variants.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">Select Option</h4>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                      selectedVariant === v
                        ? 'bg-rose-950/60 border-rose-500 text-rose-200 shadow'
                        : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-500'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center justify-between pt-2 border-t border-stone-800">
            <span className="text-sm font-medium text-stone-300">Quantity</span>
            <div className="flex items-center space-x-3 bg-stone-800 rounded-xl p-1 border border-stone-700">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg bg-stone-700 hover:bg-stone-600 text-white font-bold flex items-center justify-center transition-colors"
              >
                -
              </button>
              <span className="w-8 text-center font-bold text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg bg-stone-700 hover:bg-stone-600 text-white font-bold flex items-center justify-center transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 border-t border-stone-800 bg-stone-900 flex items-center space-x-4">
          <button
            onClick={handleAdd}
            disabled={added}
            className={`w-full py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white shadow-rose-900/30'
            }`}
          >
            {added ? (
              <>
                <Check className="w-5 h-5" />
                <span>Added to Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Bag • ${(product.price * quantity).toFixed(2)}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
