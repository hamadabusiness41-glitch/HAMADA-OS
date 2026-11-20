import React from 'react';
import { Product, WomenService, ProductCategory, ServiceCategory, getImageUrl } from '../types/catalog';
import { Sparkles, Star, ArrowRight, ShoppingBag, Calendar, ShieldCheck, Heart } from 'lucide-react';

interface HomeScreenProps {
  products: Product[];
  services: WomenService[];
  setActiveTab: (tab: string) => void;
  onOpenProduct: (product: Product) => void;
  onOpenService: (service: WomenService) => void;
  wishlistIds: Set<String>;
  onToggleWishlist: (id: string, isService: boolean, saved: boolean) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  services,
  setActiveTab,
  onOpenProduct,
  onOpenService,
  wishlistIds,
  onToggleWishlist
}) => {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const signatureServices = services.filter(s => s.isSignature).slice(0, 3);

  return (
    <div className="space-y-12 pb-24 animate-fade-in">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-stone-900 text-stone-100 rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 shadow-2xl border border-rose-500/20">
        <div className="absolute inset-0">
          <img
            src={getImageUrl('hero_pamper')}
            alt="Habbet Dalaa Hero"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/80 to-transparent" />
        </div>

        <div className="relative max-w-2xl px-6 sm:px-12 py-16 sm:py-24 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-rose-950/80 border border-rose-500/30 px-3.5 py-1.5 rounded-full text-rose-200 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-rose-300 animate-spin" />
            <span>Al Wasl Atelier & Concierge Spa</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight leading-tight text-white">
            Elevate Your <span className="bg-gradient-to-r from-rose-300 via-amber-200 to-rose-400 bg-clip-text text-transparent">Self-Care Ritual</span>
          </h1>

          <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl">
            Discover artisan botanical elixirs, 22-momme pure silk loungewear, and exclusive at-home or boutique beauty rituals curated for modern elegance.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => setActiveTab('services')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold flex items-center space-x-2 shadow-lg shadow-rose-900/30 transition-all transform hover:-translate-y-0.5"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Sanctuary Pamper</span>
            </button>
            <button
              onClick={() => setActiveTab('shop')}
              className="px-8 py-4 rounded-2xl bg-stone-800/80 hover:bg-stone-700/80 text-stone-200 border border-stone-700 font-bold flex items-center space-x-2 backdrop-blur-md transition-all"
            >
              <ShoppingBag className="w-5 h-5 text-rose-300" />
              <span>Explore Boutique</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Category Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-stone-900">Curated Collections</h2>
          <p className="text-stone-500 text-sm mt-1">Immerse yourself in our signature beauty and ritual pillars</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { cat: ProductCategory.SKINCARE, title: 'Botanical Skincare', img: 'product_skincare', tab: 'shop' },
            { cat: ProductCategory.LOUNGEWEAR, title: 'Silk & Robes', img: 'product_fashion', tab: 'shop' },
            { cat: ServiceCategory.HAMMAM_SPA, title: 'Hammam & Spa', img: 'service_spa', tab: 'services' },
            { cat: ServiceCategory.FACIAL, title: 'Glass-Skin Facials', img: 'product_skincare', tab: 'services' },
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTab(item.tab)}
              className="group relative h-56 rounded-3xl overflow-hidden shadow-md cursor-pointer transition-transform transform hover:-translate-y-1"
            >
              <img
                src={getImageUrl(item.img)}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white font-serif font-bold text-lg">{item.title}</h3>
                <p className="text-xs text-rose-300 font-medium flex items-center mt-1">
                  Explore <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Boutique Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold">Handcrafted Elixirs</span>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mt-1">Featured Boutique Products</h2>
          </div>
          <button
            onClick={() => setActiveTab('shop')}
            className="text-sm font-bold text-rose-600 hover:text-rose-700 flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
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
      </div>

      {/* Signature Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold">At-Home & Sanctuary</span>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mt-1">Signature Pamper Rituals</h2>
          </div>
          <button
            onClick={() => setActiveTab('services')}
            className="text-sm font-bold text-rose-600 hover:text-rose-700 flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signatureServices.map((service) => (
            <div
              key={service.id}
              onClick={() => onOpenService(service)}
              className="group bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-48 bg-stone-100 overflow-hidden">
                <img
                  src={getImageUrl(service.imageKey)}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full">
                  {service.durationMinutes} minutes
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] text-rose-600 font-semibold uppercase tracking-wider">{service.category}</span>
                  <h3 className="font-serif font-bold text-stone-900 text-lg mt-1">{service.name}</h3>
                  <p className="text-xs text-stone-500 mt-1">{service.subtitle}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="text-xl font-bold text-stone-900">${service.price.toFixed(2)}</span>
                  <button className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold transition-colors">
                    Book Ritual
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
