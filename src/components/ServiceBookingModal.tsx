import React, { useState } from 'react';
import { WomenService, ServiceMode, TIME_SLOTS, getImageUrl } from '../types/catalog';
import { X, Star, Calendar, Clock, MapPin, UserCheck, Sparkles, Check } from 'lucide-react';

interface ServiceBookingModalProps {
  service: WomenService | null;
  onClose: () => void;
  onBook: (
    service: WomenService,
    specialistName: string,
    mode: ServiceMode,
    dateLabel: string,
    timeSlot: string,
    notes: string
  ) => void;
  upcomingDates: string[];
}

export const ServiceBookingModal: React.FC<ServiceBookingModalProps> = ({
  service,
  onClose,
  onBook,
  upcomingDates
}) => {
  if (!service) return null;

  const [selectedMode, setSelectedMode] = useState<ServiceMode>(
    service.supportsStudio ? ServiceMode.IN_STUDIO : ServiceMode.AT_HOME
  );
  const [selectedSpecialist, setSelectedSpecialist] = useState(service.specialists[0] || 'Senior Specialist');
  const [selectedDate, setSelectedDate] = useState(upcomingDates[0] || 'Today');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);

  const handleConfirm = () => {
    onBook(service, selectedSpecialist, selectedMode, selectedDate, selectedTimeSlot, notes);
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden text-stone-100 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-900/95">
          <div className="flex items-center space-x-2">
            <span className="text-xs uppercase tracking-widest text-rose-300 font-semibold px-2.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/20">
              Sanctuary Booking
            </span>
            <span className="text-xs text-stone-400 flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1" /> {service.durationMinutes} mins
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          
          {/* Service Banner / Details */}
          <div className="flex items-center space-x-4 bg-stone-800/50 p-4 rounded-2xl border border-stone-700/50">
            <img
              src={getImageUrl(service.imageKey)}
              alt={service.name}
              className="w-20 h-20 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-serif font-bold text-lg text-white truncate">{service.name}</h3>
              <p className="text-xs text-rose-300 truncate">{service.subtitle}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-rose-200">${service.price.toFixed(2)}</span>
                <div className="flex items-center text-xs text-amber-300 font-semibold bg-stone-800 px-2 py-0.5 rounded">
                  <Star className="w-3.5 h-3.5 fill-current mr-1" />
                  {service.rating} ({service.reviewCount})
                </div>
              </div>
            </div>
          </div>

          {/* Mode Selection */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              Select Experience Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              {service.supportsStudio && (
                <button
                  type="button"
                  onClick={() => setSelectedMode(ServiceMode.IN_STUDIO)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedMode === ServiceMode.IN_STUDIO
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200 shadow'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  <p className="font-bold text-sm">Boutique Sanctuary</p>
                  <p className="text-[11px] text-stone-400 mt-0.5">Al Wasl Atelier private suites</p>
                </button>
              )}
              {service.supportsHomeVisit && (
                <button
                  type="button"
                  onClick={() => setSelectedMode(ServiceMode.AT_HOME)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedMode === ServiceMode.AT_HOME
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200 shadow'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  <p className="font-bold text-sm">At-Home Concierge</p>
                  <p className="text-[11px] text-stone-400 mt-0.5">We bring the spa to your residence</p>
                </button>
              )}
            </div>
          </div>

          {/* Specialist Selection */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              Choose Pamper Specialist
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {service.specialists.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setSelectedSpecialist(spec)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    selectedSpecialist === spec
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200 shadow'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  <UserCheck className="w-4 h-4 mx-auto mb-1 text-rose-300" />
                  <p className="text-xs font-medium truncate">{spec}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              Appointment Date
            </label>
            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
              {upcomingDates.map((dateStr) => (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => setSelectedDate(dateStr)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-medium border shrink-0 transition-all ${
                    selectedDate === dateStr
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200 shadow'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  {dateStr}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Selection */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              Preferred Time Slot
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition-all ${
                    selectedTimeSlot === slot
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200 shadow'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Special Notes */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              Special Requests or Preferences (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Prefer herbal tea, quiet ambience..."
              className="w-full bg-stone-800/80 border border-stone-700 rounded-xl px-4 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-rose-500"
            />
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-900 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-400">Total Investment</p>
            <p className="text-xl font-bold text-rose-200">${service.price.toFixed(2)}</p>
          </div>
          <button
            onClick={handleConfirm}
            disabled={booked}
            className={`px-6 py-3.5 rounded-2xl font-bold flex items-center space-x-2 transition-all shadow-lg ${
              booked
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white shadow-rose-900/30'
            }`}
          >
            {booked ? (
              <>
                <Check className="w-5 h-5" />
                <span>Appointment Confirmed!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Confirm Sanctuary Booking</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
