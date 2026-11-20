import React, { useState } from 'react';
import { Booking, TIME_SLOTS } from '../types/catalog';
import { X, Calendar, Clock, Check } from 'lucide-react';

interface RescheduleModalProps {
  booking: Booking | null;
  onClose: () => void;
  onReschedule: (bookingId: number, dateLabel: string, timeSlot: string) => void;
  upcomingDates: string[];
}

export const RescheduleModal: React.FC<RescheduleModalProps> = ({
  booking,
  onClose,
  onReschedule,
  upcomingDates
}) => {
  if (!booking) return null;

  const [selectedDate, setSelectedDate] = useState(upcomingDates[0] || 'Today');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(TIME_SLOTS[0]);
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    onReschedule(booking.id, selectedDate, selectedTimeSlot);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl p-6 text-stone-100">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-800">
          <h3 className="font-serif font-bold text-lg text-white">Reschedule Appointment</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-stone-800/60 p-3 rounded-xl border border-stone-700/50">
            <p className="text-sm font-bold text-white">{booking.serviceName}</p>
            <p className="text-xs text-rose-300 mt-0.5">Specialist: {booking.specialistName}</p>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              New Date
            </label>
            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
              {upcomingDates.map((dateStr) => (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => setSelectedDate(dateStr)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border shrink-0 transition-all ${
                    selectedDate === dateStr
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  {dateStr}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-stone-400 block mb-2">
              New Time Slot
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                    selectedTimeSlot === slot
                      ? 'bg-rose-950/60 border-rose-500 text-rose-200'
                      : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-500'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={success}
            className={`w-full py-3.5 rounded-2xl font-bold flex items-center justify-center space-x-2 mt-4 transition-all shadow-lg ${
              success
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white shadow-rose-900/30'
            }`}
          >
            {success ? (
              <>
                <Check className="w-5 h-5" />
                <span>Rescheduled Successfully!</span>
              </>
            ) : (
              <span>Confirm New Appointment Time</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
