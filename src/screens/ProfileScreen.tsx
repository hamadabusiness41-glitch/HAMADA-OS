import React, { useState } from 'react';
import { UserProfile, Booking, Order, Product, WomenService, getImageUrl } from '../types/catalog';
import { User, Calendar, Package, Heart, Sparkles, MapPin, Phone, Mail, Clock, CheckCircle, XCircle } from 'lucide-react';

interface ProfileScreenProps {
  userProfile: UserProfile;
  bookings: Booking[];
  orders: Order[];
  wishlistIds: Set<String>;
  products: Product[];
  services: WomenService[];
  onCancelBooking: (id: number) => void;
  onOpenReschedule: (booking: Booking) => void;
  onToggleWishlist: (id: string, isService: boolean, saved: boolean) => void;
  onOpenProduct: (product: Product) => void;
  onUpdateProfile: (name: string, address: string, phone: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userProfile,
  bookings,
  orders,
  wishlistIds,
  products,
  services,
  onCancelBooking,
  onOpenReschedule,
  onToggleWishlist,
  onOpenProduct,
  onUpdateProfile
}) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'orders' | 'wishlist'>('bookings');
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(userProfile.name);
  const [addressInput, setAddressInput] = useState(userProfile.defaultAddress);
  const [phoneInput, setPhoneInput] = useState(userProfile.phone);

  const wishlistProducts = products.filter(p => wishlistIds.has(p.id));

  const handleSaveProfile = () => {
    onUpdateProfile(nameInput, addressInput, phoneInput);
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-32 animate-fade-in">
      
      {/* Profile Header Card */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-8 shadow-xl border border-rose-500/20 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-gradient-to-l from-rose-500 to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center space-x-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 p-1 shadow-lg">
              <div className="w-full h-full bg-stone-900 rounded-full flex items-center justify-center font-serif text-2xl font-bold text-rose-300">
                {userProfile.name.charAt(0)}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">{userProfile.name}</h1>
                <span className="text-xs uppercase tracking-wider bg-rose-950/80 border border-rose-500/30 text-rose-300 font-semibold px-2.5 py-1 rounded-full">
                  VIP Dalaa Member
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-1 flex items-center space-x-3">
                <span className="flex items-center"><Mail className="w-3.5 h-3.5 mr-1 text-rose-300" /> {userProfile.email}</span>
                <span className="flex items-center"><Phone className="w-3.5 h-3.5 mr-1 text-rose-300" /> {userProfile.phone}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-stone-800/80 backdrop-blur-md p-4 rounded-2xl border border-stone-700">
            <Sparkles className="w-8 h-8 text-amber-300 shrink-0" />
            <div>
              <p className="text-xs text-stone-400">Pamper Glow Points</p>
              <p className="text-xl font-bold text-rose-200">{userProfile.pamperPoints} pts</p>
            </div>
          </div>
        </div>

        {/* Edit Form or Toggle */}
        <div className="mt-6 pt-6 border-t border-stone-800 flex justify-between items-center">
          <p className="text-xs text-stone-400 flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1 text-rose-300" /> Default Address: {userProfile.defaultAddress}
          </p>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-xs font-bold text-rose-300 hover:text-white transition-colors"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {isEditing && (
          <div className="mt-4 bg-stone-800/90 p-4 rounded-2xl space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Full Name"
                className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white"
              />
              <input
                type="text"
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                placeholder="Default Address"
                className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white"
              />
              <input
                type="text"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Phone Number"
                className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <button
              onClick={handleSaveProfile}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Save Profile Changes
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-stone-200 pb-2">
        {[
          { id: 'bookings', label: `Sanctuary Bookings (${bookings.length})`, icon: Calendar },
          { id: 'orders', label: `Boutique Orders (${orders.length})`, icon: Package },
          { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, icon: Heart }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-rose-950 text-rose-200 shadow border border-rose-500/30'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content: Bookings */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
              <Calendar className="w-10 h-10 text-stone-300 mx-auto mb-2" />
              <h3 className="font-serif font-bold text-stone-800">No sanctuary appointments booked</h3>
              <p className="text-xs text-stone-500 mt-1">Book a facial, hammam, or blowout to see it here.</p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-600 px-2.5 py-1 rounded-full">
                      {booking.categoryName}
                    </span>
                    <span className="text-xs text-stone-400">• {booking.serviceMode}</span>
                  </div>
                  <h3 className="font-serif font-bold text-stone-900 text-lg">{booking.serviceName}</h3>
                  <p className="text-xs text-stone-500">
                    Specialist: <span className="font-semibold text-stone-800">{booking.specialistName}</span> | Date: <span className="font-semibold text-stone-800">{booking.dateLabel} at {booking.timeSlot}</span>
                  </p>
                  {booking.notes && <p className="text-xs text-stone-400 italic">Note: "{booking.notes}"</p>}
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <div className="text-right mr-2">
                    <span className="text-lg font-bold text-stone-900">${booking.price.toFixed(2)}</span>
                    <span className="text-[10px] font-semibold text-emerald-600 block">{booking.status}</span>
                  </div>

                  <button
                    onClick={() => onOpenReschedule(booking)}
                    className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => onCancelBooking(booking.id)}
                    className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab Content: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
              <Package className="w-10 h-10 text-stone-300 mx-auto mb-2" />
              <h3 className="font-serif font-bold text-stone-800">No boutique orders placed</h3>
              <p className="text-xs text-stone-500 mt-1">Your placed e-commerce orders will appear here.</p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div>
                    <span className="text-xs font-bold text-rose-600">Order #{order.orderNumber}</span>
                    <p className="text-[11px] text-stone-400 mt-0.5">Placed via {order.paymentMethod}</p>
                  </div>
                  <span className="text-xs font-bold bg-amber-50 text-amber-700 px-3 py-1 rounded-full">
                    {order.status}
                  </span>
                </div>

                <div className="text-xs text-stone-700">
                  <p className="font-medium">{order.itemsSummary}</p>
                  <p className="text-stone-400 mt-1">Delivery to: {order.deliveryAddress}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-sm">
                  <span className="text-stone-500">{order.itemCount} items ({order.giftWrapped ? 'Gift Wrapped' : 'Standard'})</span>
                  <span className="font-bold text-stone-900">${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab Content: Wishlist */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
              <Heart className="w-10 h-10 text-stone-300 mx-auto mb-2" />
              <h3 className="font-serif font-bold text-stone-800">Your wishlist is empty</h3>
              <p className="text-xs text-stone-500 mt-1">Tap the heart icon on any boutique item to save it.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistProducts.map((product) => (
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
                        onToggleWishlist(product.id, false, true);
                      }}
                      className="absolute top-3 right-3 p-2.5 rounded-full bg-rose-500 text-white shadow"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="font-serif font-bold text-stone-900 text-base line-clamp-1">{product.name}</h3>
                      <p className="text-xs text-stone-500 line-clamp-1">{product.subtitle}</p>
                    </div>
                    <span className="text-lg font-bold text-stone-900">${product.price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
