import React, { useState } from 'react';
import {
  SEED_PRODUCTS,
  SEED_SERVICES,
  Product,
  WomenService,
  CartItem,
  Booking,
  Order,
  UserProfile,
  ServiceMode,
  BookingStatus,
  OrderStatus
} from './types/catalog';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { HomeScreen } from './screens/HomeScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ServicesScreen } from './screens/ServicesScreen';
import { BagScreen } from './screens/BagScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ServiceBookingModal } from './components/ServiceBookingModal';
import { RescheduleModal } from './components/RescheduleModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [products] = useState<Product[]>(SEED_PRODUCTS);
  const [services] = useState<WomenService[]>(SEED_SERVICES);
  
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      productId: 'prod_rose_saffron_serum',
      productName: 'Damask Rose & Saffron Elixir',
      variant: '30 ml',
      unitPrice: 68.0,
      quantity: 1,
      imageKey: 'product_skincare'
    }
  ]);

  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set(['prod_blush_silk_robe']));
  
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 1,
      serviceId: 'svc_royal_hammam',
      serviceName: 'Royal Rose & Rhassoul Hammam',
      categoryName: 'Hammam & Spa',
      specialistName: 'Noura Haddad',
      serviceMode: 'Boutique Sanctuary',
      dateLabel: 'Tomorrow',
      timeSlot: '02:00 PM',
      price: 135.0,
      durationMinutes: 75,
      notes: 'Please prepare herbal rose tea',
      status: BookingStatus.CONFIRMED,
      createdAt: Date.now()
    }
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 1,
      orderNumber: 'HBD-8492',
      itemsSummary: 'Damask Rose & Saffron Elixir (1x)',
      itemCount: 1,
      subtotal: 68.0,
      discountAmount: 0,
      giftWrapFee: 0,
      totalAmount: 68.0,
      promoCode: '',
      deliveryAddress: 'Al Wasl Road, Villa 42, Dubai',
      paymentMethod: 'Apple Pay',
      giftWrapped: false,
      status: OrderStatus.CONFIRMED,
      createdAt: Date.now()
    }
  ]);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Fatima Al-Maktoum',
    email: 'fatima.dalaa@dubai.vip',
    phone: '+971 50 482 9183',
    defaultAddress: 'Al Wasl Road, Villa 42, Dubai',
    pamperPoints: 1240,
    isDarkMode: false,
    notificationsEnabled: true
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [giftWrapped, setGiftWrapped] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('Cash on Delivery');

  // Modals state
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<WomenService | null>(null);
  const [bookingToReschedule, setBookingToReschedule] = useState<Booking | null>(null);
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Upcoming dates
  const upcomingDates = ['Today', 'Tomorrow', 'Fri, Nov 21', 'Sat, Nov 22', 'Sun, Nov 23', 'Mon, Nov 24', 'Tue, Nov 25'];

  // Handlers
  const handleAddToCart = (product: Product, variant: string, quantity: number) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.productId === product.id && item.variant === variant);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            id: Date.now(),
            productId: product.id,
            productName: product.name,
            variant,
            unitPrice: product.price,
            quantity,
            imageKey: product.imageKey
          }
        ];
      }
    });
    setToastMessage(`Added ${product.name} to your bag`);
  };

  const handleUpdateQuantity = (item: CartItem, newQty: number) => {
    setCartItems(prev => prev.map(i => i.id === item.id ? { ...i, quantity: newQty } : i));
  };

  const handleRemoveItem = (itemId: number) => {
    setCartItems(prev => prev.filter(i => i.id !== itemId));
    setToastMessage('Removed item from bag');
  };

  const handleToggleWishlist = (id: string, isService: boolean, currentlySaved: boolean) => {
    setWishlistIds(prev => {
      const next = new Set(prev);
      if (currentlySaved) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    setToastMessage(currentlySaved ? 'Removed from wishlist' : 'Saved to your wishlist');
  };

  const handleBookService = (
    service: WomenService,
    specialistName: string,
    mode: ServiceMode,
    dateLabel: string,
    timeSlot: string,
    notes: string
  ) => {
    const newBooking: Booking = {
      id: Date.now(),
      serviceId: service.id,
      serviceName: service.name,
      categoryName: service.category,
      specialistName,
      serviceMode: mode,
      dateLabel,
      timeSlot,
      price: service.price,
      durationMinutes: service.durationMinutes,
      notes,
      status: BookingStatus.CONFIRMED,
      createdAt: Date.now()
    };
    setBookings(prev => [newBooking, ...prev]);
    setSelectedServiceForBooking(null);
    setToastMessage(`Appointment confirmed with ${specialistName}`);
  };

  const handleCancelBooking = (bookingId: number) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
    setToastMessage('Booking cancelled');
  };

  const handleRescheduleBooking = (bookingId: number, dateLabel: string, timeSlot: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, dateLabel, timeSlot } : b));
    setToastMessage(`Appointment rescheduled to ${dateLabel} at ${timeSlot}`);
  };

  const handleApplyPromo = (code: string) => {
    const norm = code.trim().toUpperCase();
    if (norm === 'DALAA15' || norm === 'WELCOME10' || norm === 'GLOW20') {
      setPromoCode(norm);
      setToastMessage(`Promo ${norm} applied successfully`);
    } else {
      setToastMessage('Code not recognized. Try DALAA15 or WELCOME10');
    }
  };

  const handlePlaceOrder = (address: string) => {
    if (cartItems.length === 0) return;
    const orderNum = `HBD-${Math.floor(1000 + Math.random() * 9000)}`;
    const subtotal = cartItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const discountRate = promoCode === 'DALAA15' ? 0.15 : promoCode === 'WELCOME10' ? 0.10 : promoCode === 'GLOW20' ? 0.20 : 0;
    const discountAmount = subtotal * discountRate;
    const wrapFee = giftWrapped ? 4.0 : 0;
    const total = Math.max(0, subtotal - discountAmount + wrapFee);

    const newOrder: Order = {
      id: Date.now(),
      orderNumber: orderNum,
      itemsSummary: cartItems.map(i => `${i.productName} (${i.quantity}x)`).join(', '),
      itemCount: cartItemCount,
      subtotal,
      discountAmount,
      giftWrapFee: wrapFee,
      totalAmount: total,
      promoCode,
      deliveryAddress: address,
      paymentMethod,
      giftWrapped,
      status: OrderStatus.CONFIRMED,
      createdAt: Date.now()
    };

    setOrders(prev => [newOrder, ...prev]);
    setCartItems([]);
    setPromoCode('');
    setGiftWrapped(false);
    setUserProfile(prev => ({ ...prev, pamperPoints: prev.pamperPoints + 150 }));
    setConfirmedOrderNumber(orderNum);
  };

  const handleUpdateProfile = (name: string, address: string, phone: string) => {
    setUserProfile(prev => ({ ...prev, name, defaultAddress: address, phone }));
    setToastMessage('Profile updated successfully');
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col selection:bg-rose-200">
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <Navbar
        cartItemCount={cartItemCount}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        wishlistCount={wishlistIds.size}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeScreen
            products={products}
            services={services}
            setActiveTab={setActiveTab}
            onOpenProduct={setSelectedProductForDetail}
            onOpenService={setSelectedServiceForBooking}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeTab === 'shop' && (
          <ShopScreen
            products={products}
            onOpenProduct={setSelectedProductForDetail}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeTab === 'services' && (
          <ServicesScreen
            services={services}
            onOpenService={setSelectedServiceForBooking}
          />
        )}

        {activeTab === 'bag' && (
          <BagScreen
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            promoCode={promoCode}
            onApplyPromo={handleApplyPromo}
            onClearPromo={() => setPromoCode('')}
            giftWrapped={giftWrapped}
            onSetGiftWrapped={setGiftWrapped}
            paymentMethod={paymentMethod}
            onSetPaymentMethod={setPaymentMethod}
            onPlaceOrder={handlePlaceOrder}
            defaultAddress={userProfile.defaultAddress}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileScreen
            userProfile={userProfile}
            bookings={bookings}
            orders={orders}
            wishlistIds={wishlistIds}
            products={products}
            services={services}
            onCancelBooking={handleCancelBooking}
            onOpenReschedule={setBookingToReschedule}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={setSelectedProductForDetail}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItemCount={cartItemCount}
      />

      {/* Modals */}
      <ProductDetailModal
        product={selectedProductForDetail}
        onClose={() => setSelectedProductForDetail(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedProductForDetail ? wishlistIds.has(selectedProductForDetail.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <ServiceBookingModal
        service={selectedServiceForBooking}
        onClose={() => setSelectedServiceForBooking(null)}
        onBook={handleBookService}
        upcomingDates={upcomingDates}
      />

      <RescheduleModal
        booking={bookingToReschedule}
        onClose={() => setBookingToReschedule(null)}
        onReschedule={handleRescheduleBooking}
        upcomingDates={upcomingDates}
      />

      <OrderSuccessModal
        orderNumber={confirmedOrderNumber}
        onClose={() => setConfirmedOrderNumber(null)}
        onViewOrders={() => setActiveTab('profile')}
      />
    </div>
  );
}
