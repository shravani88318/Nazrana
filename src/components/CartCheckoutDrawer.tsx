import React, { useEffect, useMemo, useState } from 'react';
import {
  collection,
  doc,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  computeLoyaltyTier,
  CUSTOM_WAX_SEAL_FEE,
  DELIVERY_SLOTS,
  GIFT_RIBBONS,
  GIFT_WRAP_PAPERS,
  PROMO_CODES,
  WAX_SEAL_COLORS,
} from '../data/catalog';
import {
  computeIncludedGst,
  formatINR,
  FREE_SHIPPING_THRESHOLD,
  LOYALTY_POINTS_PER_UNIT,
  LOYALTY_SPEND_PER_POINT,
  LOYALTY_VALUE_PER_UNIT,
  STANDARD_SHIPPING_FEE,
} from '../lib/currency';
import {
  estimateDeliveryByPinCode,
  INDIAN_BANKS,
  INDIAN_STATES,
  isValidIndianMobile,
  isValidIndianPinCode,
} from '../lib/india';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  buildPersonalizationNoteSummary,
  computeMemoriesFeeINR,
  DEFAULT_PERSONALIZATION,
  GREETING_CARD_DESIGNS,
  PHOTO_PRINT_STYLES,
} from '../data/personalization';
import {
  CartItem,
  GiftWrappingSelection,
  OrderRecord,
  PaymentMethod,
  PersonalizationConfig,
  SavedAddress,
  UserProfile,
} from '../types/hamper';
import { GiftWrappingStep } from './GiftWrappingStep';
import { HamperVisual } from './HamperVisual';
import { MakeItPersonalStudio } from './MakeItPersonalStudio';
import { SafeImage } from './SafeImage';

interface CartCheckoutDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  user: User | null;
  profile: UserProfile | null;
  addresses: SavedAddress[];
  initialPromoCode?: string;
  onRequireAuth: () => void;
  onOrderComplete: (order: OrderRecord) => void;
}

type DrawerStep = 'bag' | 'personalise' | 'wrapping' | 'checkout' | 'receipt';

const DEFAULT_GIFT_WRAPPING: GiftWrappingSelection = {
  paperId: GIFT_WRAP_PAPERS[0].id,
  paperName: GIFT_WRAP_PAPERS[0].name,
  paperFee: GIFT_WRAP_PAPERS[0].fee,
  ribbonId: GIFT_RIBBONS[0].id,
  ribbonName: GIFT_RIBBONS[0].name,
  waxSealEnabled: false,
  waxSealColorId: WAX_SEAL_COLORS[0].id,
  waxSealColorName: WAX_SEAL_COLORS[0].name,
  waxSealMotif: 'monogram',
  waxSealMonogram: 'NZ',
  waxSealFee: 0,
  totalFee: 0,
};

function getDefaultDeliveryDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function getMinDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  open,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  user,
  profile,
  addresses,
  initialPromoCode = '',
  onRequireAuth,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [promoInput, setPromoInput] = useState(initialPromoCode);
  const [appliedPromo, setAppliedPromo] = useState(initialPromoCode);
  const [promoMessage, setPromoMessage] = useState('');
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(false);

  const [selectedAddressId, setSelectedAddressId] = useState<string>('new');
  const [recipientName, setRecipientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [saveNewAddress, setSaveNewAddress] = useState(true);

  const [deliveryDate, setDeliveryDate] = useState(getDefaultDeliveryDate());
  const [deliverySlot, setDeliverySlot] = useState(DELIVERY_SLOTS[0]);
  const [giftNote, setGiftNote] = useState('');
  const [personalization, setPersonalization] = useState<PersonalizationConfig>(
    DEFAULT_PERSONALIZATION
  );
  const [giftWrapping, setGiftWrapping] = useState<GiftWrappingSelection>(DEFAULT_GIFT_WRAPPING);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState(INDIAN_BANKS[0]);

  const [placingOrder, setPlacingOrder] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (initialPromoCode) {
      setPromoInput(initialPromoCode);
      setAppliedPromo(initialPromoCode);
    }
  }, [initialPromoCode]);

  useEffect(() => {
    if (addresses.length > 0 && selectedAddressId === 'new') {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      if (def) setSelectedAddressId(def.id);
    }
  }, [addresses, selectedAddressId]);

  useEffect(() => {
    if (profile) {
      if (!recipientName) setRecipientName(profile.name);
      if (!mobile) setMobile(profile.mobile || '');
    }
  }, [profile, recipientName, mobile]);

  const builderPersonalizationItem = useMemo(
    () => cart.find((c) => Boolean(c.personalization)),
    [cart]
  );

  useEffect(() => {
    if (
      builderPersonalizationItem?.personalization &&
      !personalization.card.message &&
      personalization.memories.photos.length === 0
    ) {
      setPersonalization(builderPersonalizationItem.personalization);
    }
  }, [builderPersonalizationItem]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const promoDiscount = useMemo(() => {
    const code = appliedPromo.trim().toUpperCase();
    const rule = PROMO_CODES[code];
    if (!rule || subtotal < rule.minSubtotal) return 0;
    return Number((subtotal * rule.discountRate).toFixed(2));
  }, [appliedPromo, subtotal]);

  const availableRedeemableUnits = useMemo(() => {
    const pts = profile?.loyaltyPoints || 0;
    const maxUnitsByPoints = Math.floor(pts / LOYALTY_POINTS_PER_UNIT);
    const afterPromo = Math.max(0, subtotal - promoDiscount);
    const maxUnitsByPrice = Math.floor(afterPromo / LOYALTY_VALUE_PER_UNIT);
    return Math.min(maxUnitsByPoints, maxUnitsByPrice);
  }, [profile, subtotal, promoDiscount]);

  const loyaltyDiscount = useLoyaltyPoints ? availableRedeemableUnits * LOYALTY_VALUE_PER_UNIT : 0;
  const loyaltyPointsUsed = useLoyaltyPoints ? availableRedeemableUnits * LOYALTY_POINTS_PER_UNIT : 0;

  const wrappingFee = cart.length > 0 ? giftWrapping.totalFee : 0;
  // Avoid double-charging memories already bundled inside a custom hamper's unitPrice
  const alreadyIncludedMemoriesFee = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          item.personalization
            ? sum + computeMemoriesFeeINR(item.personalization.memories) * item.quantity
            : sum,
        0
      ),
    [cart]
  );
  const extraMemoriesFee = useMemo(() => {
    if (cart.length === 0) return 0;
    const desired = computeMemoriesFeeINR(personalization.memories);
    return Math.max(0, desired - alreadyIncludedMemoriesFee);
  }, [cart.length, personalization.memories, alreadyIncludedMemoriesFee]);

  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const totalAmount = Math.max(
    0,
    Math.round(
      subtotal - promoDiscount - loyaltyDiscount + wrappingFee + extraMemoriesFee + shippingFee
    )
  );
  const includedGst = computeIncludedGst(totalAmount);
  const loyaltyPointsEarned = Math.min(
    2500,
    Math.max(10, Math.floor(totalAmount / LOYALTY_SPEND_PER_POINT))
  );

  const pinEstimate = useMemo(
    () => (postalCode.trim() ? estimateDeliveryByPinCode(postalCode) : null),
    [postalCode]
  );

  if (!open) return null;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const rule = PROMO_CODES[code];
    if (!rule) {
      setPromoMessage('Code not recognized. Try NAZRANA15, GOLD20, or WELCOME10.');
      setAppliedPromo('');
      return;
    }
    if (subtotal < rule.minSubtotal) {
      setPromoMessage(`Requires minimum subtotal of ${formatINR(rule.minSubtotal)}.`);
      return;
    }
    setAppliedPromo(code);
    setPromoMessage(`${code} applied (${rule.label}).`);
  };

  const handleProceedToPersonalise = () => {
    setCheckoutError('');
    setStep('personalise');
  };

  const handleProceedToWrapping = () => {
    setCheckoutError('');
    setStep('wrapping');
  };

  const handleProceedToCheckout = () => {
    if (!user || !user.emailVerified) {
      onRequireAuth();
      return;
    }
    setCheckoutError('');
    setStep('checkout');
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.emailVerified) {
      onRequireAuth();
      return;
    }

    setCheckoutError('');

    let resolvedAddress = {
      label: 'Delivery',
      recipientName: recipientName.trim(),
      mobile: mobile.trim(),
      street: street.trim(),
      city: city.trim(),
      state: stateName.trim(),
      postalCode: postalCode.trim(),
    };

    if (selectedAddressId !== 'new') {
      const found = addresses.find((a) => a.id === selectedAddressId);
      if (found) {
        resolvedAddress = {
          label: found.label,
          recipientName: found.recipientName,
          mobile: found.mobile,
          street: found.street,
          city: found.city,
          state: found.state,
          postalCode: found.postalCode,
        };
      }
    }

    if (
      !resolvedAddress.recipientName ||
      resolvedAddress.street.length < 3 ||
      !resolvedAddress.city ||
      !resolvedAddress.state
    ) {
      setCheckoutError('Please complete all required delivery address and contact fields.');
      return;
    }

    if (!isValidIndianMobile(resolvedAddress.mobile)) {
      setCheckoutError('Please enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }

    if (!isValidIndianPinCode(resolvedAddress.postalCode)) {
      setCheckoutError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    const activePinCheck = estimateDeliveryByPinCode(resolvedAddress.postalCode);
    if (paymentMethod === 'cod' && !activePinCheck.codAvailable) {
      setCheckoutError(
        'Cash on Delivery is unavailable for this extended PIN code zone. Please choose UPI, Card, or Net Banking.'
      );
      return;
    }

    let last4 = '';
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setCheckoutError('Please enter valid card details (card number, expiry, and CVC).');
        return;
      }
      last4 = digits.slice(-4);
    } else if (paymentMethod === 'upi') {
      if (!upiId.includes('@')) {
        setCheckoutError('Please enter a valid UPI ID (e.g. name@okaxis).');
        return;
      }
      last4 = 'UPI';
    } else if (paymentMethod === 'wallet') {
      last4 = 'NETB';
    } else {
      last4 = 'COD';
    }

    setPlacingOrder(true);
    try {
      const orderRef = doc(collection(db, 'orders'));
      const orderNumber = `NZ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const currentPts = profile?.loyaltyPoints ?? 100;
      const updatedPts = Math.max(0, currentPts - loyaltyPointsUsed + loyaltyPointsEarned);
      const updatedTier = computeLoyaltyTier(updatedPts);

      const orderPayload: Omit<OrderRecord, 'id'> = {
        orderNumber,
        userId: user.uid,
        customerName: (profile?.name || user.displayName || resolvedAddress.recipientName).slice(0, 100),
        customerEmail: (user.email || profile?.email || '').slice(0, 160),
        customerMobile: (profile?.mobile || resolvedAddress.mobile).slice(0, 24),
        items: cart.slice(0, 20).map((c) => ({
          id: c.id.slice(0, 80),
          name: c.name.slice(0, 120),
          type: c.type,
          quantity: c.quantity,
          unitPrice: c.unitPrice,
          summary: (
            c.customConfig
              ? `${c.customConfig.sizeName}, ${c.customConfig.includedItems.map((i) => `${i.quantity}x ${i.name}`).join(', ')}`
              : c.outfitOptions
                ? [
                    c.outfitOptions.clothingType,
                    c.outfitOptions.size
                      ? c.outfitOptions.secondSize
                        ? `Sizes ${c.outfitOptions.size} & ${c.outfitOptions.secondSize}`
                        : `Size ${c.outfitOptions.size}`
                      : undefined,
                    c.outfitOptions.colorName,
                    `Card: ${c.outfitOptions.greetingCardName}`,
                    `Wrap: ${c.outfitOptions.wrappingPaperName}`,
                    `Ribbon: ${c.outfitOptions.ribbonColorName}`,
                    c.outfitOptions.addOns.length > 0
                      ? `Extras: ${c.outfitOptions.addOns.map((a) => a.label).join(', ')}`
                      : undefined,
                  ]
                    .filter(Boolean)
                    .join(' · ')
                : c.subtitle
          ).slice(0, 240),
        })),
        deliveryDate,
        deliverySlot,
        deliveryAddress: resolvedAddress,
        giftNote: (
          buildPersonalizationNoteSummary(personalization, 500) ||
          giftNote ||
          cart.find((c) => c.giftNote)?.giftNote ||
          ''
        ).slice(0, 500),
        giftWrapping: {
          paperId: giftWrapping.paperId,
          paperName: giftWrapping.paperName.slice(0, 80),
          paperFee: giftWrapping.paperFee,
          ribbonId: giftWrapping.ribbonId,
          ribbonName: giftWrapping.ribbonName.slice(0, 80),
          waxSealEnabled: giftWrapping.waxSealEnabled,
          waxSealColorId: giftWrapping.waxSealColorId,
          waxSealColorName: giftWrapping.waxSealColorName.slice(0, 60),
          waxSealMotif: giftWrapping.waxSealMotif,
          waxSealMonogram: (giftWrapping.waxSealMonogram || 'NZ')
            .replace(/[^a-zA-Z]/g, '')
            .toUpperCase()
            .slice(0, 2),
          waxSealFee: giftWrapping.waxSealEnabled ? CUSTOM_WAX_SEAL_FEE : 0,
          totalFee:
            giftWrapping.paperFee + (giftWrapping.waxSealEnabled ? CUSTOM_WAX_SEAL_FEE : 0),
        },
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'cod_pending' : 'paid',
        paymentLast4: last4,
        promoCode: appliedPromo.trim().toUpperCase().slice(0, 32),
        subtotal,
        discountAmount: Number((promoDiscount + loyaltyDiscount).toFixed(2)),
        loyaltyPointsUsed,
        loyaltyPointsEarned,
        shippingFee,
        totalAmount,
        status: 'confirmed',
        trackingNote: `Order confirmed — scheduled for ${deliveryDate} (${deliverySlot}).`,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const batch = writeBatch(db);
      batch.set(orderRef, orderPayload);

      const userRef = doc(db, 'users', user.uid);
      if (profile) {
        batch.update(userRef, {
          loyaltyPoints: updatedPts,
          loyaltyTier: updatedTier,
          updatedAt: serverTimestamp(),
        });
      }

      if (selectedAddressId === 'new' && saveNewAddress && profile) {
        const addrRef = doc(collection(db, 'users', user.uid, 'addresses'));
        batch.set(addrRef, {
          userId: user.uid,
          label: 'Saved Delivery',
          recipientName: resolvedAddress.recipientName,
          mobile: resolvedAddress.mobile,
          street: resolvedAddress.street,
          city: resolvedAddress.city,
          state: resolvedAddress.state,
          postalCode: resolvedAddress.postalCode,
          isDefault: addresses.length === 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();

      const finalRecord: OrderRecord = { ...orderPayload, id: orderRef.id };
      setConfirmedOrder(finalRecord);
      onClearCart();
      setStep('receipt');
      onOrderComplete(finalRecord);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'orders');
      } catch {
        setCheckoutError(
          'Unable to complete order right now. Please verify your email and delivery fields.'
        );
      }
    } finally {
      setPlacingOrder(false);
    }
  };

  const resetAndClose = () => {
    if (step === 'receipt') {
      setStep('bag');
      setConfirmedOrder(null);
      setGiftWrapping(DEFAULT_GIFT_WRAPPING);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1B18]/45 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
    >
      <div className="bg-[#FAF8F5] w-full max-w-xl h-full flex flex-col border-l border-[#E6DFD5] shadow-2xl">
        <div className="px-6 py-4 bg-white border-b border-[#E6DFD5]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-[#9C7A47]" />
              <h2 className="font-display text-2xl text-[#1E1B18]">
                {step === 'bag'
                  ? 'Your Gift Bag'
                  : step === 'personalise'
                    ? 'Make It Personal'
                    : step === 'wrapping'
                      ? 'Wrapping & Wax Seal'
                      : step === 'checkout'
                        ? 'Delivery & Secure Payment'
                        : 'Order Confirmed'}
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close bag drawer"
              className="p-1.5 rounded-lg text-[#6B625B] hover:text-[#1E1B18] hover:bg-[#F2EDE6] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {cart.length > 0 && step !== 'receipt' && (
            <div className="mt-3 flex items-center gap-3 overflow-x-auto text-[11px] border-t border-[#E6DFD5] pt-2.5">
              {(
                [
                  { id: 'bag', label: '01. Bag' },
                  { id: 'personalise', label: '02. Personalise' },
                  { id: 'wrapping', label: '03. Wrap & Seal' },
                  { id: 'checkout', label: '04. Delivery' },
                ] as const
              ).map((s, idx) => {
                const orderIdx = ['bag', 'personalise', 'wrapping', 'checkout'].indexOf(step);
                const isActive = step === s.id;
                const isPast = idx < orderIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (s.id === 'checkout') {
                        handleProceedToCheckout();
                      } else {
                        setStep(s.id);
                      }
                    }}
                    className={`whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#1E1B18] font-semibold'
                        : isPast
                          ? 'text-[#9C7A47] hover:text-[#1E1B18]'
                          : 'text-[#6B625B] hover:text-[#1E1B18]'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 'bag' && (
            <>
              {cart.length === 0 ? (
                <div className="py-16 text-center bg-white border border-[#E6DFD5] rounded-2xl p-8">
                  <ShoppingBag className="w-8 h-8 text-[#9C7A47] mx-auto mb-3" />
                  <h3 className="font-display text-2xl text-[#1E1B18] mb-1">Your bag is empty</h3>
                  <p className="text-sm text-[#6B625B] mb-5">
                    Explore our curated hampers or design a bespoke box in the studio.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B] transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#E6DFD5] rounded-xl p-4 flex gap-4"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F2EDE6] shrink-0">
                        {item.image ? (
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <HamperVisual
                            product={{ id: item.productId || item.id, name: item.name, image: '' }}
                            alt={item.name}
                            compact
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#1E1B18] truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#6B625B] line-clamp-1">{item.subtitle}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#6B625B] hover:text-[#8E3B46] hover:bg-[#F7EFEF] rounded-md transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {item.customConfig && (
                          <div className="mt-2 p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E6DFD5] text-[11px] text-[#554D46]">
                            <p className="font-semibold text-[#1E1B18]">
                              For: {item.customConfig.recipientName}
                              {item.customConfig.monogramText
                                ? ` · Monogram "${item.customConfig.monogramText}"`
                                : ''}
                            </p>
                            <p className="mt-0.5 line-clamp-2">
                              {item.customConfig.includedItems
                                .map((inc) => `${inc.quantity}× ${inc.name}`)
                                .join(', ')}
                            </p>
                          </div>
                        )}

                        {item.outfitOptions && (
                          <div className="mt-2 p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E9DCCB] text-[11px] text-[#5C4639] space-y-1">
                            {(item.outfitOptions.clothingType ||
                              item.outfitOptions.size ||
                              item.outfitOptions.colorName) && (
                              <p className="font-medium text-[#403027] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                {item.outfitOptions.clothingType && (
                                  <span>{item.outfitOptions.clothingType}</span>
                                )}
                                {item.outfitOptions.size && (
                                  <span>
                                    {item.outfitOptions.secondSize
                                      ? `Sizes: ${item.outfitOptions.size} & ${item.outfitOptions.secondSize}`
                                      : `Size: ${item.outfitOptions.size}`}
                                  </span>
                                )}
                                {item.outfitOptions.colorName && (
                                  <span className="inline-flex items-center gap-1">
                                    {item.outfitOptions.colorHex && (
                                      <span
                                        className="w-2.5 h-2.5 rounded-full border border-[#403027]/25 inline-block"
                                        style={{ backgroundColor: item.outfitOptions.colorHex }}
                                      />
                                    )}
                                    <span>{item.outfitOptions.colorName}</span>
                                  </span>
                                )}
                              </p>
                            )}
                            <p className="truncate">
                              Card: {item.outfitOptions.greetingCardName} · Wrap:{' '}
                              {item.outfitOptions.wrappingPaperName} · Ribbon:{' '}
                              {item.outfitOptions.ribbonColorName}
                            </p>
                            {item.outfitOptions.addOns.length > 0 && (
                              <p className="truncate">
                                Extras:{' '}
                                {item.outfitOptions.addOns.map((a) => a.label).join(', ')}
                              </p>
                            )}
                            {item.outfitOptions.personalMessage && (
                              <p className="italic line-clamp-1">
                                &ldquo;{item.outfitOptions.personalMessage}&rdquo;
                              </p>
                            )}
                          </div>
                        )}

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E6DFD5] rounded-lg bg-[#FAF8F5]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="px-2 py-1 text-[#6B625B] hover:text-[#1E1B18]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold tabular-nums text-[#1E1B18]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label="Increase quantity"
                              className="px-2 py-1 text-[#6B625B] hover:text-[#1E1B18]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-semibold text-[#403027] tabular-nums block">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="bg-white border border-[#E6DFD5] rounded-xl p-4 space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. NAZRANA15)"
                        aria-label="Promo code"
                        className="flex-1 px-3 py-2 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg uppercase text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2 text-xs font-medium bg-[#F2EDE6] text-[#1E1B18] border border-[#E6DFD5] rounded-lg hover:bg-[#E6DFD5] transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMessage && <p className="text-xs text-[#9C7A47]">{promoMessage}</p>}

                    {profile && (
                      <label className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#E6DFD5] text-xs cursor-pointer">
                        <span className="flex items-center gap-2 text-[#1E1B18]">
                          <input
                            type="checkbox"
                            disabled={availableRedeemableUnits === 0}
                            checked={useLoyaltyPoints}
                            onChange={(e) => setUseLoyaltyPoints(e.target.checked)}
                            className="accent-[#1E1B18]"
                          />
                          <span>
                            Redeem Loyalty Points ({profile.loyaltyPoints} pts available)
                          </span>
                        </span>
                        <span className="font-semibold text-[#755B49] tabular-nums">
                          {availableRedeemableUnits > 0
                            ? `Save ${formatINR(availableRedeemableUnits * LOYALTY_VALUE_PER_UNIT)}`
                            : `Need ${LOYALTY_POINTS_PER_UNIT} pts`}
                        </span>
                      </label>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {step === 'personalise' && (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-4 sm:p-5">
              <MakeItPersonalStudio
                value={personalization}
                onChange={setPersonalization}
                compact
              />
            </div>
          )}

          {step === 'wrapping' && (
            <GiftWrappingStep value={giftWrapping} onChange={setGiftWrapping} />
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-5">
              {checkoutError && (
                <div className="p-3 rounded-lg bg-[#F7EFEF] border border-[#D8B8B8] text-xs text-[#8E3B46]">
                  {checkoutError}
                </div>
              )}

              <div className="bg-white border border-[#E6DFD5] rounded-xl p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
                    Presentation Selected
                  </p>
                  <p className="text-xs font-medium text-[#1E1B18] truncate mt-0.5">
                    {giftWrapping.paperName} · {giftWrapping.ribbonName}
                    {giftWrapping.waxSealEnabled
                      ? ` · ${giftWrapping.waxSealColorName} Wax Seal (${
                          giftWrapping.waxSealMotif === 'monogram'
                            ? giftWrapping.waxSealMonogram || 'NZ'
                            : giftWrapping.waxSealMotif
                        })`
                      : ' · Foil Seal'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('wrapping')}
                  className="text-xs font-medium text-[#9C7A47] hover:text-[#1E1B18] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Edit
                </button>
              </div>

              <div className="bg-white border border-[#E6DFD5] rounded-xl p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
                    Card &amp; Memories
                  </p>
                  <p className="text-xs font-medium text-[#1E1B18] truncate mt-0.5">
                    {GREETING_CARD_DESIGNS.find((d) => d.id === personalization.card.designId)?.name}
                    {personalization.card.message.trim()
                      ? ` · "${personalization.card.message.trim().slice(0, 38)}${
                          personalization.card.message.trim().length > 38 ? '…' : ''
                        }"`
                      : ' · No message written'}
                    {personalization.memories.enabled && personalization.memories.photos.length > 0
                      ? ` · ${
                          PHOTO_PRINT_STYLES.find((s) => s.id === personalization.memories.style)
                            ?.name
                        } (${personalization.memories.photos.length})`
                      : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('personalise')}
                  className="text-xs font-medium text-[#9C7A47] hover:text-[#1E1B18] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Edit
                </button>
              </div>

              <div className="bg-white border border-[#E6DFD5] rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Schedule Delivery</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-date" className="block text-xs font-medium text-[#1E1B18] mb-1">
                      Delivery Date
                    </label>
                    <input
                      id="chk-date"
                      type="date"
                      required
                      min={getMinDate()}
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-slot" className="block text-xs font-medium text-[#1E1B18] mb-1">
                      Time Window
                    </label>
                    <select
                      id="chk-slot"
                      value={deliverySlot}
                      onChange={(e) => setDeliverySlot(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    >
                      {DELIVERY_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E6DFD5] rounded-xl p-5 space-y-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
                  Recipient &amp; Address
                </p>

                {addresses.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {addresses.map((addr) => (
                      <label
                        key={addr.id}
                        className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                          selectedAddressId === addr.id
                            ? 'border-[#9C7A47] bg-[#F2EDE6]/60'
                            : 'border-[#E6DFD5] hover:border-[#D4C9BA]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="savedAddress"
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-0.5 accent-[#1E1B18]"
                        />
                        <div>
                          <p className="font-semibold text-[#1E1B18]">
                            {addr.label} · {addr.recipientName}
                          </p>
                          <p className="text-[#6B625B]">
                            {addr.street}, {addr.city}, {addr.state} {addr.postalCode} · {addr.mobile}
                          </p>
                        </div>
                      </label>
                    ))}
                    <label
                      className={`flex items-center gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                        selectedAddressId === 'new'
                          ? 'border-[#9C7A47] bg-[#F2EDE6]/60'
                          : 'border-[#E6DFD5] hover:border-[#D4C9BA]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="savedAddress"
                        checked={selectedAddressId === 'new'}
                        onChange={() => setSelectedAddressId('new')}
                        className="accent-[#1E1B18]"
                      />
                      <span className="font-semibold text-[#1E1B18]">
                        Deliver to a different address
                      </span>
                    </label>
                  </div>
                )}

                {selectedAddressId === 'new' && (
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Recipient full name"
                      className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      maxLength={16}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit Indian mobile (+91)"
                      className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                    <input
                      type="text"
                      required
                      maxLength={240}
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Flat, house no., street & landmark"
                      className="sm:col-span-2 px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City / District"
                      className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        required
                        aria-label="State or Union Territory"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                      >
                        <option value="">Select State / UT</option>
                        {stateName && !INDIAN_STATES.includes(stateName) && (
                          <option value={stateName}>{stateName}</option>
                        )}
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={6}
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="6-digit PIN code"
                        className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9C7A47]"
                      />
                    </div>
                    {pinEstimate && (
                      <div
                        className={`sm:col-span-2 px-3 py-2 rounded-lg border text-[11px] flex flex-wrap items-center justify-between gap-2 ${
                          pinEstimate.valid
                            ? 'bg-[#F8F3EC] border-[#E9DCCB] text-[#403027]'
                            : 'bg-[#F7EFEF] border-[#D8B8B8] text-[#8E3B46]'
                        }`}
                      >
                        <span>
                          {pinEstimate.valid
                            ? `${pinEstimate.regionLabel} · ${pinEstimate.estimateLabel}`
                            : pinEstimate.estimateLabel}
                        </span>
                        {pinEstimate.valid && (
                          <span className="font-medium text-[#755B49]">
                            {pinEstimate.codAvailable ? 'COD available' : 'Prepaid only'}
                          </span>
                        )}
                      </div>
                    )}
                    <label className="sm:col-span-2 flex items-center gap-2 text-xs text-[#6B625B]">
                      <input
                        type="checkbox"
                        checked={saveNewAddress}
                        onChange={(e) => setSaveNewAddress(e.target.checked)}
                        className="accent-[#1E1B18]"
                      />
                      <span>Save this address to my account for future gifting</span>
                    </label>
                  </div>
                )}

                <div>
                  <label htmlFor="chk-note" className="block text-xs font-medium text-[#1E1B18] mb-1 mt-2">
                    Delivery Instructions or Card Note
                  </label>
                  <input
                    id="chk-note"
                    type="text"
                    maxLength={500}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Gate code or extra note for our courier..."
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#E6DFD5] rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Secure Payment</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#6B625B]">
                    <Lock className="w-3 h-3" /> Encrypted Checkout
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'upi' as const, label: 'UPI' },
                    { id: 'card' as const, label: 'Debit / Credit Card' },
                    { id: 'wallet' as const, label: 'Net Banking' },
                    { id: 'cod' as const, label: 'Cash on Delivery' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`py-2 px-2.5 text-xs font-medium rounded-lg border transition-colors ${
                        paymentMethod === m.id
                          ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                          : 'bg-[#FAF8F5] text-[#6B625B] border-[#E6DFD5] hover:text-[#1E1B18]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(
                          e.target.value
                            .replace(/\D/g, '')
                            .replace(/(.{4})/g, '$1 ')
                            .trim()
                        )
                      }
                      placeholder="Card number (RuPay / Visa / Mastercard)"
                      className="col-span-2 px-3 py-2 text-sm font-mono bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                    <input
                      type="text"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="px-3 py-2 text-sm font-mono bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                    <input
                      type="password"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                      placeholder="CVV"
                      className="px-3 py-2 text-sm font-mono bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    />
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="Enter UPI ID (e.g. yourname@okaxis, @ybl, @ibl)"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                  />
                )}

                {paymentMethod === 'wallet' && (
                  <div className="space-y-2">
                    <label
                      htmlFor="chk-bank"
                      className="block text-xs font-medium text-[#403027]"
                    >
                      Select Indian Bank
                    </label>
                    <select
                      id="chk-bank"
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                    >
                      {INDIAN_BANKS.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="text-xs text-[#403027] bg-[#E9DCCB]/60 p-3 rounded-lg border border-[#E9DCCB] space-y-1">
                    <p className="font-semibold text-[#403027]">
                      Cash on Delivery Total: {formatINR(totalAmount)}
                    </p>
                    <p className="text-[#755B49]">
                      Complimentary shipping applies on orders {formatINR(FREE_SHIPPING_THRESHOLD)}+.
                      Pay by cash or UPI upon recipient handoff.
                    </p>
                  </div>
                )}

                <p className="text-[11px] text-[#755B49] leading-relaxed">
                  Payment preview — no live card, UPI, or bank charges are processed yet.
                </p>
              </div>
            </form>
          )}

          {step === 'receipt' && confirmedOrder && (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 sm:p-8 text-center space-y-5">
              <CheckCircle2 className="w-10 h-10 text-[#9C7A47] mx-auto" />
              <div>
                <p className="font-mono text-xs text-[#9C7A47] font-semibold">
                  {confirmedOrder.orderNumber}
                </p>
                <h3 className="font-display text-3xl text-[#1E1B18] mt-1">
                  Order Confirmed — Preparing Shipment
                </h3>
                <p className="text-sm text-[#755B49] mt-2">
                  Scheduled for {confirmedOrder.deliveryDate} ({confirmedOrder.deliverySlot}).
                </p>
                <p className="mt-3 text-xs font-display italic text-[#755B49]">
                  NAZRANA (नज़राना) — A Feeling, Beautifully Wrapped. Thank you for letting us wrap your thoughtful gesture.
                </p>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E6DFD5] rounded-xl p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#6B625B]">Recipient</span>
                  <span className="font-semibold text-[#1E1B18]">
                    {confirmedOrder.deliveryAddress.recipientName}
                  </span>
                </div>
                {confirmedOrder.giftWrapping && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B625B] shrink-0">Wrapping</span>
                    <span className="font-semibold text-[#1E1B18] text-right">
                      {confirmedOrder.giftWrapping.paperName} ·{' '}
                      {confirmedOrder.giftWrapping.ribbonName}
                      {confirmedOrder.giftWrapping.waxSealEnabled
                        ? ` · ${confirmedOrder.giftWrapping.waxSealColorName} Seal`
                        : ''}
                    </span>
                  </div>
                )}
                {confirmedOrder.giftNote && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B625B] shrink-0">Card &amp; Memories</span>
                    <span className="font-medium text-[#1E1B18] text-right line-clamp-2 max-w-[260px]">
                      {confirmedOrder.giftNote}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6B625B]">Payment</span>
                  <span className="font-semibold text-[#1E1B18] uppercase">
                    {confirmedOrder.paymentMethod} ({confirmedOrder.paymentLast4})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B625B]">Loyalty Earned</span>
                  <span className="font-semibold text-[#9C7A47] tabular-nums">
                    +{confirmedOrder.loyaltyPointsEarned} pts
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#755B49]">Incl. 5% GST</span>
                  <span className="font-medium text-[#403027] tabular-nums">
                    {formatINR(computeIncludedGst(confirmedOrder.totalAmount))}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E9DCCB] text-sm font-semibold text-[#403027]">
                  <span>Total Charged</span>
                  <span className="tabular-nums">{formatINR(confirmedOrder.totalAmount)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors"
              >
                Track Order Progress
              </button>
            </div>
          )}
        </div>

        {cart.length > 0 && step !== 'receipt' && (
          <div className="bg-white border-t border-[#E6DFD5] px-6 py-4 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#755B49]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Promo ({appliedPromo})</span>
                  <span className="tabular-nums">−{formatINR(promoDiscount)}</span>
                </div>
              )}
              {loyaltyDiscount > 0 && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Loyalty Redemption ({loyaltyPointsUsed} pts)</span>
                  <span className="tabular-nums">−{formatINR(loyaltyDiscount)}</span>
                </div>
              )}
              {extraMemoriesFee > 0 && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Add Your Memories Prints</span>
                  <span className="tabular-nums">{formatINR(extraMemoriesFee)}</span>
                </div>
              )}
              {wrappingFee > 0 && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Bespoke Wrapping &amp; Seal</span>
                  <span className="tabular-nums">{formatINR(wrappingFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#755B49]">
                <span>
                  Scheduled Courier{' '}
                  {subtotal >= FREE_SHIPPING_THRESHOLD
                    ? `(Free ${formatINR(FREE_SHIPPING_THRESHOLD)}+)`
                    : ''}
                </span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#755B49]/80">
                <span>Taxes (5% GST incl.)</span>
                <span className="tabular-nums">{formatINR(includedGst)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#403027] pt-1.5 border-t border-[#E9DCCB]">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(totalAmount)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={handleProceedToPersonalise}
                className="w-full py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors flex items-center justify-center gap-2"
              >
                <span>Make It Personal (Card &amp; Photos)</span>
              </button>
            ) : step === 'personalise' ? (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3 text-xs font-medium border border-[#E6DFD5] rounded-lg text-[#6B625B] hover:text-[#1E1B18] hover:border-[#D4C9BA]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleProceedToWrapping}
                  className="flex-1 py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Continue to Wrapping &amp; Wax Seal</span>
                </button>
              </div>
            ) : step === 'wrapping' ? (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('personalise')}
                  className="px-4 py-3 text-xs font-medium border border-[#E6DFD5] rounded-lg text-[#6B625B] hover:text-[#1E1B18] hover:border-[#D4C9BA]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="flex-1 py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {user && user.emailVerified
                      ? 'Continue to Delivery & Payment'
                      : 'Sign In to Checkout & Earn Points'}
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('wrapping')}
                  className="px-4 py-3 text-xs font-medium border border-[#E6DFD5] rounded-lg text-[#6B625B] hover:text-[#1E1B18] hover:border-[#D4C9BA]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={placingOrder}
                  className="flex-1 py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] disabled:opacity-50 transition-colors tabular-nums"
                >
                  {placingOrder
                    ? 'Processing Order...'
                    : `Complete Order · ${formatINR(totalAmount)}`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
