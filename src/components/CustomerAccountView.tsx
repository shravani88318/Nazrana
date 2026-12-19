import React, { useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { sendEmailVerification, signOut, User } from 'firebase/auth';
import {
  Award,
  Check,
  Heart,
  LogOut,
  MapPin,
  PackageCheck,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  formatINR,
  LOYALTY_POINTS_PER_UNIT,
  LOYALTY_SPEND_PER_POINT,
  LOYALTY_VALUE_PER_UNIT,
} from '../lib/currency';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { resolveWishlistItems } from '../lib/wishlist';
import {
  AudienceProductItem,
  BuilderItem,
  HamperProduct,
  OrderRecord,
  OrderStatus,
  SavedAddress,
  UserProfile,
} from '../types/hamper';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface CustomerAccountViewProps {
  mode: 'tracking' | 'account';
  user: User | null;
  profile: UserProfile | null;
  addresses: SavedAddress[];
  orders: OrderRecord[];
  products: HamperProduct[];
  wishlist: string[];
  onOpenAuth: () => void;
  onAddToCart: (product: HamperProduct) => void;
  onAddIndividualToCart?: (item: AudienceProductItem) => void;
  onAddBuilderItemToCart?: (item: BuilderItem) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenWishlistPage?: () => void;
  initialTab?: 'orders' | 'profile' | 'addresses' | 'wishlist';
  tabToken?: number;
}

const TRACKING_STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'crafting', label: 'Handcrafting' },
  { key: 'quality_check', label: 'Quality Check' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export const CustomerAccountView: React.FC<CustomerAccountViewProps> = ({
  mode,
  user,
  profile,
  addresses,
  orders,
  products,
  wishlist,
  onOpenAuth,
  onAddToCart,
  onAddIndividualToCart,
  onAddBuilderItemToCart,
  onToggleWishlist,
  onOpenWishlistPage,
  initialTab,
  tabToken = 0,
}) => {
  const [accountTab, setAccountTab] = useState<'orders' | 'profile' | 'addresses' | 'wishlist'>(
    initialTab || (mode === 'tracking' ? 'orders' : 'profile')
  );

  React.useEffect(() => {
    if (initialTab) {
      setAccountTab(initialTab);
    }
  }, [initialTab, tabToken]);
  const [orderLookup, setOrderLookup] = useState('');

  const [editName, setEditName] = useState(profile?.name || '');
  const [editMobile, setEditMobile] = useState(profile?.mobile || '');
  const [profileSaved, setProfileSaved] = useState(false);

  React.useEffect(() => {
    if (profile) {
      setEditName(profile.name || '');
      setEditMobile(profile.mobile || '');
    }
  }, [profile]);

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrRecipient, setAddrRecipient] = useState('');
  const [addrMobile, setAddrMobile] = useState('');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPostal, setAddrPostal] = useState('');
  const [verifySent, setVerifySent] = useState(false);

  const wishlistItems = useMemo(
    () => resolveWishlistItems(wishlist, products),
    [wishlist, products]
  );

  const filteredOrders = useMemo(() => {
    const q = orderLookup.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.orderNumber.toLowerCase().includes(q) ||
        o.deliveryAddress.recipientName.toLowerCase().includes(q)
    );
  }, [orders, orderLookup]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        name: (editName || profile.name).trim().slice(0, 100),
        mobile: (editMobile || profile.mobile).trim().slice(0, 24),
        updatedAt: serverTimestamp(),
      });
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2500);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const path = `users/${user.uid}/addresses`;
    try {
      await addDoc(collection(db, path), {
        userId: user.uid,
        label: addrLabel.trim().slice(0, 40),
        recipientName: addrRecipient.trim().slice(0, 100),
        mobile: addrMobile.trim().slice(0, 24),
        street: addrStreet.trim().slice(0, 240),
        city: addrCity.trim().slice(0, 80),
        state: addrState.trim().slice(0, 80),
        postalCode: addrPostal.trim().slice(0, 20),
        isDefault: addresses.length === 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setShowAddrForm(false);
      setAddrRecipient('');
      setAddrMobile('');
      setAddrStreet('');
      setAddrCity('');
      setAddrState('');
      setAddrPostal('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!user) return;
    const path = `users/${user.uid}/addresses/${addressId}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    const path = `orders/${orderId}`;
    try {
      await updateDoc(doc(db, path), {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  if (!user) {
    return (
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-[#E6DFD5] rounded-2xl p-10 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-2">
            Account &amp; Live Order Tracking
          </p>
          <h1 className="font-display text-4xl text-[#403027] mb-3">
            Your Account &amp; Orders
          </h1>
          <p className="text-sm text-[#6B625B] max-w-md mx-auto mb-6">
            Sign in to view your profile, saved delivery addresses, wishlist, loyalty rewards, and
            real-time order tracking — all in one place.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-6 py-3 bg-[#403027] text-[#F8F3EC] text-sm font-medium rounded-lg hover:bg-[#5A4437] transition-colors"
          >
            Sign In or Register
          </button>
        </div>
      </section>
    );
  }

  const loyaltyPoints = profile?.loyaltyPoints ?? 100;
  const loyaltyTier = profile?.loyaltyTier ?? 'Silver';
  const nextTierTarget = loyaltyTier === 'Silver' ? 500 : loyaltyTier === 'Gold' ? 1500 : 1500;
  const progressPct = Math.min(100, Math.round((loyaltyPoints / nextTierTarget) * 100));

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      {!user.emailVerified && (
        <div className="bg-[#F7EFEF] border border-[#D8B8B8] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#8E3B46]">
            Please verify your email ({user.email}) via the link sent to your inbox to unlock
            checkout and saved preferences.
          </p>
          <button
            type="button"
            onClick={async () => {
              await sendEmailVerification(user);
              setVerifySent(true);
            }}
            className="px-3.5 py-1.5 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B]"
          >
            {verifySent ? 'Verification Sent' : 'Resend Verification'}
          </button>
        </div>
      )}

      <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
            {loyaltyTier} Member <span aria-hidden="true">·</span> {user.email}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#1E1B18] mt-1">
            {profile?.name || user.displayName || 'Valued Guest'}
          </h1>
          <div className="mt-4 max-w-sm">
            <div className="flex justify-between text-xs text-[#6B625B] mb-1.5 tabular-nums">
              <span>{loyaltyPoints} NAZRANA Points</span>
              <span>
                {loyaltyTier === 'Platinum'
                  ? 'Top Tier Unlocked'
                  : `${Math.max(0, nextTierTarget - loyaltyPoints)} pts to next tier`}
              </span>
            </div>
            <div className="h-2 bg-[#F2EDE6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9C7A47] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-[#FAF8F5] border border-[#E6DFD5] rounded-xl px-4 py-3 text-right">
            <p className="text-[11px] text-[#6B625B] flex items-center gap-1 justify-end">
              <Award className="w-3.5 h-3.5 text-[#9C7A47]" />
              <span>Available Credit</span>
            </p>
            <p className="text-lg font-semibold text-[#403027] tabular-nums">
              {formatINR(Math.floor(loyaltyPoints / LOYALTY_POINTS_PER_UNIT) * LOYALTY_VALUE_PER_UNIT)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => signOut(auth)}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E6DFD5] rounded-lg text-xs font-medium text-[#6B625B] hover:text-[#1E1B18] hover:bg-[#F2EDE6] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EDE6] border border-[#E6DFD5] rounded-xl w-fit">
        {[
          { id: 'orders' as const, label: `Orders & Tracking (${orders.length})` },
          { id: 'profile' as const, label: 'Profile & Rewards' },
          { id: 'addresses' as const, label: `Saved Addresses (${addresses.length})` },
          { id: 'wishlist' as const, label: `Wishlist (${wishlistItems.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setAccountTab(t.id)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              accountTab === t.id
                ? 'bg-white text-[#1E1B18] shadow-xs'
                : 'text-[#6B625B] hover:text-[#1E1B18]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {accountTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl text-[#1E1B18]">
              Order History &amp; Real-Time Delivery Progress
            </h2>
            <input
              type="search"
              value={orderLookup}
              onChange={(e) => setOrderLookup(e.target.value)}
              placeholder="Filter by Order # (e.g. NZ-2026...)"
              className="px-3.5 py-2 text-xs bg-white border border-[#E6DFD5] rounded-lg w-64 text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
            />
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-10 text-center">
              <PackageCheck className="w-8 h-8 text-[#9C7A47] mx-auto mb-2" />
              <p className="font-display text-2xl text-[#1E1B18]">No orders placed yet</p>
              <p className="text-xs text-[#6B625B] mt-1">
                Once you place an order, live courier milestones will appear right here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const activeIdx = TRACKING_STEPS.findIndex((s) => s.key === order.status);
                const isCancelled = order.status === 'cancelled';

                return (
                  <div
                    key={order.id}
                    className="bg-white border border-[#E6DFD5] rounded-2xl p-6 space-y-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E6DFD5]">
                      <div>
                        <p className="font-mono text-xs text-[#9C7A47] font-semibold">
                          {order.orderNumber}
                        </p>
                        <p className="text-sm font-semibold text-[#1E1B18] mt-0.5">
                          Scheduled Delivery: {order.deliveryDate} <span aria-hidden="true">·</span>{' '}
                          {order.deliverySlot}
                        </p>
                        <p className="text-xs text-[#6B625B] mt-0.5">
                          To: {order.deliveryAddress.recipientName}, {order.deliveryAddress.street},{' '}
                          {order.deliveryAddress.city}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-semibold text-[#403027] tabular-nums">
                          {formatINR(order.totalAmount)}
                        </p>
                        <p className="text-xs text-[#6B625B] uppercase">
                          {order.paymentMethod} · {order.paymentStatus.replace('_', ' ')}
                        </p>
                      </div>
                    </div>

                    {isCancelled ? (
                      <div className="p-3 bg-[#F7EFEF] border border-[#D8B8B8] rounded-lg text-xs text-[#8E3B46] font-semibold">
                        Order Cancelled — {order.trackingNote}
                      </div>
                    ) : (
                      <div>
                        <div className="grid grid-cols-5 gap-2 mb-3">
                          {TRACKING_STEPS.map((st, idx) => {
                            const reached = idx <= activeIdx;
                            return (
                              <div key={st.key} className="space-y-1.5">
                                <div
                                  className={`h-1.5 rounded-full ${
                                    reached ? 'bg-[#9C7A47]' : 'bg-[#F2EDE6]'
                                  }`}
                                />
                                <p
                                  className={`text-[11px] font-medium ${
                                    reached ? 'text-[#1E1B18] font-semibold' : 'text-[#8C8279]'
                                  }`}
                                >
                                  {st.label}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                        <p className="text-xs text-[#6B625B] bg-[#FAF8F5] px-3.5 py-2.5 rounded-lg border border-[#E6DFD5]">
                          {order.trackingNote}
                        </p>
                      </div>
                    )}

                    <div className="space-y-1.5 text-xs">
                      {order.items.map((it, idx) => (
                        <div key={`${it.id}-${idx}`} className="flex justify-between text-[#1E1B18]">
                          <span>
                            {it.quantity}× {it.name}{' '}
                            <span className="text-[#6B625B]">({it.summary})</span>
                          </span>
                          <span className="tabular-nums font-medium">
                            {formatINR(it.unitPrice * it.quantity)}
                          </span>
                        </div>
                      ))}
                      {order.giftWrapping && (
                        <div className="flex justify-between text-[#6B625B] pt-1.5 border-t border-[#E6DFD5]">
                          <span>
                            Wrapping: {order.giftWrapping.paperName} · {order.giftWrapping.ribbonName}
                            {order.giftWrapping.waxSealEnabled
                              ? ` · ${order.giftWrapping.waxSealColorName} Wax Seal (${
                                  order.giftWrapping.waxSealMotif === 'monogram'
                                    ? order.giftWrapping.waxSealMonogram || 'NZ'
                                    : order.giftWrapping.waxSealMotif
                                })`
                              : ' · Foil Seal'}
                          </span>
                          <span className="tabular-nums">
                            {order.giftWrapping.totalFee === 0
                              ? 'Free'
                              : formatINR(order.giftWrapping.totalFee)}
                          </span>
                        </div>
                      )}
                    </div>

                    {order.status === 'confirmed' && (
                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCancelOrder(order.id)}
                          className="text-xs font-medium text-[#8E3B46] hover:underline"
                        >
                          Cancel Order
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {accountTab === 'profile' && (
        <div className="grid md:grid-cols-2 gap-6">
          <form
            onSubmit={handleSaveProfile}
            className="bg-white border border-[#E6DFD5] rounded-2xl p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-[#1E1B18]">Personal Details</h2>
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-[#1E1B18] mb-1">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                maxLength={100}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
            </div>
            <div>
              <label htmlFor="prof-mobile" className="block text-xs font-medium text-[#1E1B18] mb-1">
                Mobile Number
              </label>
              <input
                id="prof-mobile"
                type="tel"
                maxLength={24}
                value={editMobile}
                onChange={(e) => setEditMobile(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1E1B18] mb-1">Email</label>
              <input
                type="email"
                disabled
                value={user.email || ''}
                className="w-full px-3 py-2 text-sm bg-[#F2EDE6] border border-[#E6DFD5] rounded-lg text-[#6B625B]"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B] transition-colors"
              >
                Save Changes
              </button>
              {profileSaved && (
                <span className="text-xs text-[#9C7A47] inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Saved
                </span>
              )}
            </div>
          </form>

          <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-2xl text-[#1E1B18]">Loyalty Tier Benefits</h2>
            <div className="space-y-3 text-xs">
              {[
                {
                  tier: 'Silver (0 – 499 pts)',
                  perk: `100 welcome bonus points, 1 pt per ₹${LOYALTY_SPEND_PER_POINT} spent, redeem ${LOYALTY_POINTS_PER_UNIT} pts for ${formatINR(LOYALTY_VALUE_PER_UNIT)} off.`,
                },
                {
                  tier: 'Gold (500 – 1,499 pts)',
                  perk: 'Complimentary foil monogramming and priority holiday delivery slots.',
                },
                {
                  tier: 'Platinum (1,500+ pts)',
                  perk: 'Dedicated gifting concierge, seasonal preview gifts, and complimentary courier.',
                },
              ].map((row) => (
                <div
                  key={row.tier}
                  className={`p-3.5 rounded-xl border ${
                    row.tier.startsWith(loyaltyTier)
                      ? 'bg-[#F2EDE6] border-[#9C7A47]'
                      : 'border-[#E6DFD5]'
                  }`}
                >
                  <p className="font-semibold text-[#1E1B18]">{row.tier}</p>
                  <p className="text-[#6B625B] mt-1">{row.perk}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {accountTab === 'addresses' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-[#1E1B18]">Saved Delivery Addresses</h2>
            <button
              type="button"
              onClick={() => setShowAddrForm((p) => !p)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Address</span>
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={handleAddAddress}
              className="bg-white border border-[#E6DFD5] rounded-2xl p-6 grid sm:grid-cols-2 gap-3"
            >
              <input
                required
                maxLength={40}
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                placeholder="Label (Home, Office)"
                className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
              <input
                required
                maxLength={100}
                value={addrRecipient}
                onChange={(e) => setAddrRecipient(e.target.value)}
                placeholder="Recipient Name"
                className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
              <input
                required
                maxLength={24}
                value={addrMobile}
                onChange={(e) => setAddrMobile(e.target.value)}
                placeholder="Mobile Number"
                className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
              <input
                required
                maxLength={240}
                value={addrStreet}
                onChange={(e) => setAddrStreet(e.target.value)}
                placeholder="Street Address"
                className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
              <input
                required
                maxLength={80}
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                placeholder="City"
                className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  maxLength={80}
                  value={addrState}
                  onChange={(e) => setAddrState(e.target.value)}
                  placeholder="State"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                />
                <input
                  required
                  maxLength={20}
                  value={addrPostal}
                  onChange={(e) => setAddrPostal(e.target.value)}
                  placeholder="Postal Code"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddrForm(false)}
                  className="px-4 py-2 text-xs text-[#6B625B] hover:text-[#1E1B18]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B]"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white border border-[#E6DFD5] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9C7A47]">
                      <MapPin className="w-3.5 h-3.5" />
                      {addr.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteAddress(addr.id)}
                      aria-label={`Delete ${addr.label} address`}
                      className="text-[#6B625B] hover:text-[#8E3B46] p-1 hover:bg-[#F7EFEF] rounded-md transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-[#1E1B18]">{addr.recipientName}</p>
                  <p className="text-xs text-[#6B625B] mt-1">
                    {addr.street}, {addr.city}, {addr.state} {addr.postalCode}
                  </p>
                  <p className="text-xs text-[#6B625B] mt-1">{addr.mobile}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {accountTab === 'wishlist' && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-2xl text-[#1E1B18] flex items-center gap-2">
              <span>Saved Wishlist</span>
              <Heart className="w-5 h-5 text-[#FF0000] fill-[#FF0000]" aria-hidden="true" />
            </h2>
            {onOpenWishlistPage && (
              <button
                type="button"
                onClick={onOpenWishlistPage}
                className="text-xs font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-2"
              >
                Open Full Wishlist Page
              </button>
            )}
          </div>
          {wishlistItems.length === 0 ? (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-10 text-center">
              <Heart className="w-8 h-8 text-[#B5A394] mx-auto mb-2" />
              <p className="text-sm font-medium text-[#403027] mb-1">
                Your wishlist is waiting for a little love!
              </p>
              <p className="text-xs text-[#6B625B]">
                Save the gifts you adore and come back to them whenever you like.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E6DFD5] rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#F2EDE6]">
                    {item.image ? (
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#F8F3EC]">
                        <span
                          className="w-10 h-10 rounded-full border border-black/10"
                          style={{ backgroundColor: item.toneHex || '#D9B7B0' }}
                        />
                      </div>
                    )}
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <WishlistHeartButton
                        active={true}
                        onToggle={() => onToggleWishlist(item.id)}
                        productName={item.name}
                        size="sm"
                      />
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#6B625B]">{item.category}</p>
                      <h3 className="font-display text-xl text-[#1E1B18] mt-0.5">{item.name}</h3>
                    </div>
                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E6DFD5]">
                      <span className="text-sm font-semibold tabular-nums text-[#403027]">
                        {formatINR(item.priceINR)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(item.id)}
                          className="text-xs text-[#6B625B] hover:text-[#FF0000] hover:underline"
                        >
                          Remove
                        </button>
                        <button
                          type="button"
                          disabled={!item.inStock}
                          onClick={() => {
                            if (item.sourceHamper) onAddToCart(item.sourceHamper);
                            else if (item.sourceIndividual && onAddIndividualToCart)
                              onAddIndividualToCart(item.sourceIndividual);
                            else if (item.sourceBuilderItem && onAddBuilderItemToCart)
                              onAddBuilderItemToCart(item.sourceBuilderItem);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#403027] text-[#F8F3EC] text-xs font-medium rounded-lg hover:bg-[#5A4437] disabled:opacity-45 transition-colors"
                        >
                          <ShoppingBag className="w-3 h-3" /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
