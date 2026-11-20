import React, { useState } from 'react';
import { WomenService, ServiceCategory, getImageUrl } from '../types/catalog';
import { Search, Star, Clock, Sparkles, MapPin, Home, Building2 } from 'lucide-react';

export enum ServiceModeFilter {
  ALL = "All Modes",
  AT_HOME = "At-Home",
  IN_STUDIO = "In-Studio"
}

interface ServicesScreenProps {
  services: WomenService[];
  onOpenService: (service: WomenService) => void;
}

export const ServicesScreen: React.FC<ServicesScreenProps> = ({
  services,
  onOpenService
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>(ServiceCategory.ALL);
  const [modeFilter, setModeFilter] = useState<ServiceModeFilter>(ServiceModeFilter.ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = Object.values(ServiceCategory);

  const filtered = services.filter(service => {
    const matchesCat = selectedCategory === ServiceCategory.ALL || service.category === selectedCategory;
    const matchesMode = whenMode(service, modeFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery = q === '' ||
      service.name.toLowerCase().includes(q) ||
      service.subtitle.toLowerCase().includes(q) ||
      service.highlights.some(h => h.toLowerCase().includes(q));
    return matchesCat && matchesMode && matchesQuery;
  });

  function whenMode(service: WomenService, filter: ServiceModeFilter): boolean {
    switch (filter) {
      case ServiceModeFilter.ALL: return true;
      case ServiceModeFilter.AT_HOME: return service.supportsHomeVisit;
      case ServiceModeFilter.IN_STUDIO: return service.supportsStudio;
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold">Sanctuary & Spa Suites</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">Women's Beauty & Wellness</h1>
          <p className="text-stone-500 text-sm mt-1">Book expert therapists for your Al Wasl Studio visit or At-Home Concierge pamper session.</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hammam, facial, massage..."
            className="w-full bg-white border border-stone-200 rounded-2xl pl-10 pr-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-rose-500 shadow-sm"
          />
        </div>
      </div>

      {/* Categories & Mode Filter */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-stone-200">
        <div className="flex items-center space-x-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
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

        {/* Mode filter pills */}
        <div className="flex items-center space-x-2 shrink-0">
          {Object.values(ServiceModeFilter).map((mode) => (
            <button
              key={mode}
              onClick={() => setModeFilter(mode)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                modeFilter === mode
                  ? 'bg-rose-600 text-white border-rose-600 shadow'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 p-8">
          <Sparkles className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="font-serif font-bold text-lg text-stone-800">No matching sanctuary services</h3>
          <p className="text-stone-500 text-sm mt-1">Try adjusting your filters or search keywords.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <div
              key={service.id}
              onClick={() => onOpenService(service)}
              className="group bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 bg-stone-100 overflow-hidden">
                  <img
                    src={getImageUrl(service.imageKey)}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-stone-200 text-xs font-semibold px-3 py-1 rounded-full flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-rose-300" />
                    <span>{service.durationMinutes} mins</span>
                  </div>

                  <div className="absolute bottom-3 left-3 flex items-center space-x-1.5">
                    {service.supportsStudio && (
                      <span className="bg-stone-900/90 text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center">
                        <Building2 className="w-3 h-3 mr-1" /> Studio
                      </span>
                    )}
                    {service.supportsHomeVisit && (
                      <span className="bg-rose-950/90 text-rose-200 text-[10px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center">
                        <Home className="w-3 h-3 mr-1" /> At-Home
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] text-rose-600 font-semibold uppercase tracking-wider">{service.category}</span>
                    <h3 className="font-serif font-bold text-stone-900 text-xl mt-1">{service.name}</h3>
                    <p className="text-xs text-stone-500 mt-1">{service.subtitle}</p>
                  </div>

                  <p className="text-stone-600 text-xs leading-relaxed line-clamp-2">{service.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {service.highlights.map((h, i) => (
                      <span key={i} className="text-[10px] bg-stone-100 text-stone-700 px-2.5 py-1 rounded-md font-medium">
                        ✦ {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-stone-100 mt-4">
                <div>
                  <span className="text-xs text-stone-400 block">Investment</span>
                  <span className="text-xl font-bold text-stone-900">${service.price.toFixed(2)}</span>
                </div>
                <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 text-white font-bold text-xs shadow-md shadow-rose-900/20 hover:from-rose-500 hover:to-amber-500 transition-all">
                  Book Ritual
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
