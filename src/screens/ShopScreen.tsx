import React, { useState } from 'react';
import { Product, ProductCategory, getImageUrl } from '../types/catalog';
import { Search, Star, ShoppingBag, Heart, SlidersHorizontal, Sparkles } from 'lucide-react';

export enum ShopSortOption {
  FEATURED = "Featured",
  PRICE_LOW_TO_HIGH = "Price: Low–High",
  TOP_RATED = "Top Rated"
}

interface ShopScreenProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  wishlistIds: Set<String>;
  onToggleWishlist: (id: string, isService: boolean, saved: boolean) => void;
}

export const ShopScreen: React.FC<ShopScreenProps> = ({
  products,
  onOpenProduct,
  wishlistIds,
  onToggleWishlist
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(ProductCategory.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<ShopSortOption>(ShopSortOption.FEATURED);

  const categories = Object.values(ProductCategory);

  const filtered = products.filter(product => {
    const matchesCat = selectedCategory === ProductCategory.ALL || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery = q === '' ||
      product.name.toLowerCase().includes(q) ||
      product.subtitle.toLowerCase().includes(q) ||
      product.keyNotes.some(note => note.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  }).sort((a, b) => {
    if (sortOption === ShopSortOption.FEATURED) return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    if (sortOption === ShopSortOption.PRICE_LOW_TO_HIGH) return a.price - b.price;
    if (sortOption === ShopSortOption.TOP_RATED) return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold">Al Wasl Boutique</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">Skincare, Scent & Rituals</h1>
          <p className="text-stone-500 text-sm mt-1">Exquisite artisanal formulations and pure silk self-care treasures.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search elixirs, robes, notes..."
            className="w-full bg-white border border-stone-200 rounded-2xl pl-10 pr-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-500 shadow-sm"
          />
        </div>
      </div>

      {/* Category Pills & Sort */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-rose-950 text-rose-200 shadow border border-rose-500/30'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort selector */}
        <div className="flex items-center space-x-2 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-stone-500" />
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as ShopSortOption)}
            className="bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs font-medium text-stone-700 focus:outline-none focus:border-rose-500 shadow-sm cursor-pointer"
          >
            {Object.values(ShopSortOption).map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 p-8">
          <Sparkles className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="font-serif font-bold text-lg text-stone-800">No boutique items found</h3>
          <p className="text-stone-500 text-sm mt-1">Try searching for a different keyword or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => {
            const isWishlist = wishlistIds.has(product.id);
            return (
              <div
                key={product.id}
                onClick={() => onOpenProduct(product)}
                className="group bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-square bg-stone-100 overflow-hidden">
                  <img
                    src={getImageUrl(product.imageKey)}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id, false, isWishlist);
                    }}
                    className={`absolute top-3 right-3 p-2.5 rounded-full shadow backdrop-blur-md transition-colors ${
                      isWishlist ? 'bg-rose-500 text-white' : 'bg-white/80 text-stone-700 hover:text-rose-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlist ? 'fill-current' : ''}`} />
                  </button>
                  {product.originalPrice && (
                    <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Sale
                    </span>
                  )}
                  {product.isBundle && (
                    <span className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Gift Set
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] text-stone-400 font-medium uppercase tracking-wider">{product.category}</span>
                    <h3 className="font-serif font-bold text-stone-900 text-base mt-0.5 line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-stone-500 line-clamp-1 mt-1">{product.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-bold text-stone-900">${product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-stone-400 line-through">${product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="flex items-center text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-current mr-1" />
                      {product.rating}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
