import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { ActiveSection, Header } from './components/Header';
import { LoadingScreen } from './components/LoadingScreen';
import { NazranaLogo } from './components/NazranaLogo';
import { StorefrontHome } from './components/StorefrontHome';
import { StyleCollectionPage } from './components/StyleCollectionPage';
import { AudienceCollectionPage } from './components/AudienceCollectionPage';
import {
  BuilderRecipient,
  BuilderStyleFilter,
  HamperBuilder,
} from './components/HamperBuilder';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { AuthModal } from './components/AuthModal';
import { CustomerAccountView } from './components/CustomerAccountView';
import { WishlistPage } from './components/WishlistPage';
import { AdminDashboard } from './components/AdminDashboard';
import {
  DrawerNavActionId,
  NavigationDrawer,
} from './components/NavigationDrawer';
import { InfoModal, InfoModalType } from './components/InfoModal';
import {
  CorporateGiftingPage,
  CorporateSectionTab,
} from './components/CorporateGiftingPage';
import { ALL_HAMPERS } from './data/catalog';
import {
  ALL_AUDIENCE_HAMPERS,
  audienceProductToBuilderItem,
  getBuilderItemsForHamper,
} from './data/boysGirlsCatalog';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from './lib/firebase';
import {
  AudienceProductItem,
  BuilderItem,
  CartItem,
  CatalogOverride,
  HamperProduct,
  OrderRecord,
  SavedAddress,
  StyleCollectionId,
  TraditionalSubcollection,
  UserProfile,
} from './types/hamper';

import {
  dedupeWishlistIds,
  ResolvedWishlistItem,
  resolveWishlistItems,
  WISHLIST_MAX_ITEMS,
  WISHLIST_STORAGE_KEY,
} from './lib/wishlist';

const CART_STORAGE_KEY = 'aurelia_cart_v1';
const RECENTLY_VIEWED_STORAGE_KEY = 'nazrana_recently_viewed_v1';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveSection>('storefront');
  const [activeStyleCollection, setActiveStyleCollection] = useState<StyleCollectionId | null>(null);
  const [activeTraditionalSub, setActiveTraditionalSub] = useState<TraditionalSubcollection | 'All'>('All');
  const [traditionalSubToken, setTraditionalSubToken] = useState(0);
  const [scrollToEthnicAccessories, setScrollToEthnicAccessories] = useState(false);
  const [activeAudienceCollection, setActiveAudienceCollection] = useState<'boys' | 'girls' | null>(null);
  const [activeCorporateTab, setActiveCorporateTab] = useState<CorporateSectionTab>('hampers');
  const [builderPresetStyle, setBuilderPresetStyle] = useState<BuilderStyleFilter>('All');
  const [builderPresetRecipient, setBuilderPresetRecipient] = useState<BuilderRecipient>('anyone');
  const [builderInitialStep, setBuilderInitialStep] = useState<1 | 2 | 3>(1);
  const [builderInitialPersonalTab, setBuilderInitialPersonalTab] = useState<'card' | 'memories'>('card');
  const [builderNavToken, setBuilderNavToken] = useState(0);
  const [builderPreloadedItems, setBuilderPreloadedItems] = useState<BuilderItem[] | undefined>(undefined);
  const [accountInitialTab, setAccountInitialTab] = useState<'orders' | 'profile' | 'addresses' | 'wishlist' | undefined>(undefined);
  const [accountTabToken, setAccountTabToken] = useState(0);
  const [storefrontFilter, setStorefrontFilter] = useState<{
    recipient?: 'her' | 'him' | 'anyone' | 'all';
    occasion?: string;
    resetAll?: boolean;
    scrollTarget?: 'catalog' | 'about' | 'top';
    token: number;
  } | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeDrawerItemId, setActiveDrawerItemId] = useState<DrawerNavActionId | null>('home');
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [userOrders, setUserOrders] = useState<OrderRecord[]>([]);
  const [overrides, setOverrides] = useState<Record<string, CatalogOverride>>({});

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [guestWishlist, setGuestWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? dedupeWishlistIds(parsed) : [];
    } catch {
      return [];
    }
  });
  const [optimisticWishlist, setOptimisticWishlist] = useState<string[] | null>(null);
  const mergedForUidRef = useRef<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENTLY_VIEWED_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<HamperProduct | null>(null);
  const [promoCodeFromBanner, setPromoCodeFromBanner] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      try {
        const lightweight = cart.map((item) =>
          item.personalization
            ? {
                ...item,
                personalization: {
                  ...item.personalization,
                  memories: { ...item.personalization.memories, photos: [] },
                },
              }
            : item
        );
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lightweight));
      } catch {
        // ignore storage failure
      }
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(guestWishlist));
    } catch {
      // ignore storage failure
    }
  }, [guestWishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENTLY_VIEWED_STORAGE_KEY, JSON.stringify(recentlyViewedIds));
    } catch {
      // ignore storage failure
    }
  }, [recentlyViewedIds]);

  const handleOpenProduct = (product: HamperProduct) => {
    setSelectedProduct(product);
    setRecentlyViewedIds((prev) =>
      [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 12)
    );
  };

  const showToast = (msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2400);
  };

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (!currentUser) {
        setProfile(null);
        setAddresses([]);
        setUserOrders([]);
        setOptimisticWishlist(null);
        mergedForUidRef.current = null;
        setIsAdminUser(false);
        return;
      }

      setIsAdminUser(
        Boolean(
          currentUser.emailVerified &&
            currentUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
        )
      );
    });
    return unsub;
  }, []);

  // Public Catalog Overrides listener (non-PII)
  useEffect(() => {
    const path = 'catalogOverrides';
    const q = query(collection(db, path), limit(30));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const next: Record<string, CatalogOverride> = {};
        snap.docs.forEach((d) => {
          const data = d.data() as CatalogOverride;
          next[d.id] = data;
        });
        setOverrides(next);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return unsub;
  }, []);

  // Verified Customer Profile, Addresses & Orders listeners
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;

    const uid = user.uid;
    const userPath = `users/${uid}`;
    const userRef = doc(db, 'users', uid);

    const ensureProfile = async () => {
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          const pendingMobile = localStorage.getItem('aurelia_pending_mobile') || '';
          await setDoc(userRef, {
            uid,
            name: (user.displayName || user.email?.split('@')[0] || 'NAZRANA Guest').slice(0, 100),
            email: (user.email || '').slice(0, 160),
            mobile: pendingMobile.slice(0, 24),
            loyaltyPoints: 100,
            loyaltyTier: 'Silver',
            wishlist: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          localStorage.removeItem('aurelia_pending_mobile');
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, userPath);
      }
    };
    ensureProfile();

    const unsubProfile = onSnapshot(
      userRef,
      (snap) => {
        if (snap.exists()) {
          const nextProfile = snap.data() as UserProfile;
          setProfile(nextProfile);
          setOptimisticWishlist(null);
        }
      },
      (err) => {
        handleFirestoreError(err, OperationType.GET, userPath);
      }
    );

    const addrPath = `users/${uid}/addresses`;
    const unsubAddrs = onSnapshot(
      query(collection(db, addrPath), limit(15)),
      (snap) => {
        setAddresses(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SavedAddress, 'id'>),
          }))
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, addrPath);
      }
    );

    const ordersPath = 'orders';
    const unsubOrders = onSnapshot(
      query(
        collection(db, ordersPath),
        where('userId', '==', uid),
        orderBy('createdAt', 'desc'),
        limit(25)
      ),
      (snap) => {
        setUserOrders(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<OrderRecord, 'id'>),
          }))
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, ordersPath);
      }
    );

    return () => {
      unsubProfile();
      unsubAddrs();
      unsubOrders();
    };
  }, [authReady, user]);

  const products = useMemo<HamperProduct[]>(() => {
    const combined = [...ALL_HAMPERS, ...ALL_AUDIENCE_HAMPERS];
    return combined.map((p) => {
      const ov = overrides[p.id];
      if (!ov) return p;
      const nextPrice = ov.priceOverride > 0 ? ov.priceOverride : p.price;
      return {
        ...p,
        inStock: ov.inStock,
        price: nextPrice,
        priceINR: nextPrice,
        tag: ov.featured ? 'Featured' : p.tag,
      };
    });
  }, [overrides]);

  // Automatically merge any guest wishlist items into signed-in account once per login
  useEffect(() => {
    if (!user || !user.emailVerified || !profile) return;
    if (mergedForUidRef.current === user.uid) return;
    mergedForUidRef.current = user.uid;

    if (guestWishlist.length === 0) return;

    const existing = dedupeWishlistIds(profile.wishlist || []);
    const merged = dedupeWishlistIds([...existing, ...guestWishlist]);
    const addedCount = merged.length - existing.length;

    setGuestWishlist([]);
    try {
      localStorage.removeItem(WISHLIST_STORAGE_KEY);
    } catch {
      // ignore
    }

    if (addedCount > 0) {
      setOptimisticWishlist(merged);
      const path = `users/${user.uid}`;
      updateDoc(doc(db, path), {
        wishlist: merged,
        updatedAt: serverTimestamp(),
      })
        .then(() => {
          showToast(
            `Synced ${addedCount} saved ${addedCount === 1 ? 'item' : 'items'} to your account`
          );
        })
        .catch((err) => {
          setOptimisticWishlist(null);
          handleFirestoreError(err, OperationType.UPDATE, path);
        });
    }
  }, [user, profile, guestWishlist]);

  const activeWishlist = useMemo<string[]>(() => {
    if (user && user.emailVerified && profile) {
      return dedupeWishlistIds(optimisticWishlist ?? profile.wishlist ?? []);
    }
    return dedupeWishlistIds(guestWishlist);
  }, [user, profile, optimisticWishlist, guestWishlist]);

  const resolvedWishlistCount = useMemo(
    () => resolveWishlistItems(activeWishlist, products).length,
    [activeWishlist, products]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const recentlyViewedProducts = useMemo<HamperProduct[]>(() => {
    const map = new Map(products.map((p) => [p.id, p]));
    return recentlyViewedIds
      .map((id) => map.get(id))
      .filter((p): p is HamperProduct => Boolean(p));
  }, [recentlyViewedIds, products]);

  const handleAddReadyHamper = (product: HamperProduct, quantity = 1, giftNote = '') => {
    setCart((prev) => {
      const existing = prev.find(
        (c) => c.type === 'ready' && c.productId === product.id && (c.giftNote || '') === giftNote
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [
        ...prev,
        {
          id: `ready-${product.id}-${Date.now()}`,
          type: 'ready',
          productId: product.id,
          name: product.name,
          subtitle: product.subtitle,
          image: product.image,
          unitPrice: product.price,
          priceINR: product.priceINR,
          quantity,
          giftNote,
        },
      ];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const handleAddIndividualProductToCart = (item: AudienceProductItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.type === 'ready' && c.productId === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          id: `item-${item.id}-${Date.now()}`,
          type: 'ready',
          productId: item.id,
          name: item.name,
          subtitle: `${item.sectionTitle} · ${item.unitLabel}`,
          image: item.image,
          unitPrice: item.price,
          priceINR: item.priceINR,
          quantity: 1,
        },
      ];
    });
    showToast(`Added "${item.name}" to your bag`);
  };

  const handleAddCustomHamper = (customItem: CartItem) => {
    setCart((prev) => [...prev, customItem]);
    setCartOpen(true);
    showToast('Custom hamper added to your bag');
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddBuilderItemToCart = (item: BuilderItem) => {
    const priceINR = item.priceINR ?? item.price;
    setCart((prev) => {
      const existing = prev.find((c) => c.type === 'ready' && c.productId === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          id: `builder-item-${item.id}-${Date.now()}`,
          type: 'ready',
          productId: item.id,
          name: item.name,
          subtitle: `${item.category} · ${item.unitLabel}`,
          image: '',
          unitPrice: priceINR,
          priceINR,
          quantity: 1,
        },
      ];
    });
    showToast(`Added "${item.name}" to your bag`);
  };

  const persistWishlist = async (next: string[], toastText: string) => {
    const cleanNext = dedupeWishlistIds(next).slice(0, WISHLIST_MAX_ITEMS);

    if (!user || !user.emailVerified || !profile) {
      setGuestWishlist(cleanNext);
      showToast(toastText);
      return;
    }

    const previous = activeWishlist;
    setOptimisticWishlist(cleanNext);
    showToast(toastText);

    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, path), {
        wishlist: cleanNext,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      setOptimisticWishlist(previous);
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleToggleWishlist = async (productId: string) => {
    const current = activeWishlist;
    const isRemoving = current.includes(productId);
    const next = isRemoving
      ? current.filter((id) => id !== productId)
      : [productId, ...current];

    await persistWishlist(
      next,
      isRemoving ? 'Removed from wishlist' : 'Saved to your wishlist'
    );
  };

  const handleClearWishlist = async () => {
    if (activeWishlist.length === 0) return;
    await persistWishlist([], 'Wishlist cleared');
  };

  const handleMoveAllWishlistToCart = async (items: ResolvedWishlistItem[]) => {
    if (items.length === 0) return;

    setCart((prev) => {
      let next = [...prev];
      const now = Date.now();
      items.forEach((item, idx) => {
        const existing = next.find((c) => c.type === 'ready' && c.productId === item.id);
        if (existing) {
          next = next.map((c) =>
            c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c
          );
        } else {
          next.push({
            id: `wl-${item.id}-${now}-${idx}`,
            type: 'ready',
            productId: item.id,
            name: item.name,
            subtitle: item.subtitle,
            image: item.image || '',
            unitPrice: item.priceINR,
            priceINR: item.priceINR,
            quantity: 1,
          });
        }
      });
      return next;
    });

    const movedIds = new Set(items.map((i) => i.id));
    const remaining = activeWishlist.filter((id) => !movedIds.has(id));
    await persistWishlist(
      remaining,
      `Moved ${items.length} ${items.length === 1 ? 'item' : 'items'} to your bag`
    );
    setCartOpen(true);
  };

  const handleNavigate = (section: ActiveSection) => {
    setActiveView(section);
    setActiveStyleCollection(null);
    setActiveAudienceCollection(null);
    setScrollToEthnicAccessories(false);
    if (section === 'storefront') {
      setActiveDrawerItemId('home');
    } else if (section === 'builder') {
      setBuilderPresetStyle('All');
      setBuilderPresetRecipient('anyone');
      setBuilderInitialStep(1);
      setBuilderNavToken((t) => t + 1);
      setActiveDrawerItemId('build:hamper');
    } else if (section === 'wishlist') {
      setActiveDrawerItemId('shopping:wishlist');
    } else if (section === 'tracking') {
      setAccountInitialTab('orders');
      setAccountTabToken((t) => t + 1);
      setActiveDrawerItemId('shopping:orders');
    } else if (section === 'account') {
      setAccountInitialTab('profile');
      setAccountTabToken((t) => t + 1);
      setActiveDrawerItemId('account:profile');
    } else if (section === 'corporate') {
      setActiveDrawerItemId('corporate:hampers');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBuilderWithStyle = (
    presetStyle: BuilderStyleFilter = 'All',
    recipient: BuilderRecipient = 'anyone',
    step: 1 | 2 | 3 = 1,
    personalTab: 'card' | 'memories' = 'card',
    syncDrawerId?: DrawerNavActionId
  ) => {
    setBuilderPresetStyle(presetStyle);
    setBuilderPresetRecipient(recipient);
    setBuilderInitialStep(step);
    setBuilderInitialPersonalTab(personalTab);
    setBuilderNavToken((t) => t + 1);
    setActiveStyleCollection(null);
    setActiveAudienceCollection(null);
    setActiveView('builder');
    if (syncDrawerId) {
      setActiveDrawerItemId(syncDrawerId);
    } else if (step === 3) {
      setActiveDrawerItemId(personalTab === 'memories' ? 'build:memories' : 'build:personalise');
    } else {
      setActiveDrawerItemId('build:hamper');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStyleCollection = (
    collectionId: StyleCollectionId,
    subcollection: TraditionalSubcollection | 'All' = 'All',
    focusAccessories = false,
    syncDrawerId?: DrawerNavActionId
  ) => {
    setActiveView('storefront');
    setActiveAudienceCollection(null);
    setActiveStyleCollection(collectionId);
    setActiveTraditionalSub(subcollection);
    setScrollToEthnicAccessories(focusAccessories);
    setTraditionalSubToken((t) => t + 1);
    if (syncDrawerId) {
      setActiveDrawerItemId(syncDrawerId);
    } else if (collectionId === 'traditional-indian') {
      const subMap: Partial<Record<TraditionalSubcollection, DrawerNavActionId>> = {
        'Traditional Gifts for Her': 'traditional:her',
        'Traditional Gifts for Him': 'traditional:him',
        'Festive Hampers': 'traditional:festive',
        'Wedding Hampers': 'traditional:wedding',
        'Bridesmaid Hampers': 'traditional:bridesmaid',
        'Diwali Hampers': 'traditional:diwali',
        'Rakhi Hampers': 'traditional:rakhi',
        'Housewarming Hampers': 'traditional:housewarming',
      };
      setActiveDrawerItemId(
        focusAccessories
          ? 'traditional:ethnic-accessories'
          : subcollection !== 'All'
          ? subMap[subcollection] || 'traditional:festive'
          : 'traditional:festive'
      );
    } else {
      const styleMap: Partial<Record<StyleCollectionId, DrawerNavActionId>> = {
        'modern-aesthetic': 'collections:modern-aesthetic',
        luxury: 'collections:luxury',
        'cute-coquette': 'collections:cute-coquette',
        minimalist: 'collections:minimalist',
        'hobby-interest': 'collections:hobby-interest',
        personalised: 'collections:personalised',
        'festive-celebration': 'collections:all',
      };
      setActiveDrawerItemId(styleMap[collectionId] || 'collections:all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAudienceCollection = (audience: 'boys' | 'girls') => {
    setActiveView('storefront');
    setActiveStyleCollection(null);
    setScrollToEthnicAccessories(false);
    setActiveAudienceCollection(audience);
    setActiveDrawerItemId(audience === 'girls' ? 'collections:her' : 'collections:him');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCorporate = (tab: CorporateSectionTab = 'hampers') => {
    setActiveStyleCollection(null);
    setActiveAudienceCollection(null);
    setActiveCorporateTab(tab);
    setActiveView('corporate');
    setActiveDrawerItemId(`corporate:${tab}` as DrawerNavActionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStorefrontFilter = (
    recipient: 'her' | 'him' | 'anyone' | 'all' | undefined,
    occasion: string | undefined,
    scrollTarget: 'catalog' | 'about' | 'top' = 'catalog',
    resetAll = false
  ) => {
    setActiveView('storefront');
    setActiveStyleCollection(null);
    setActiveAudienceCollection(null);
    setScrollToEthnicAccessories(false);
    setStorefrontFilter({
      recipient,
      occasion,
      resetAll,
      scrollTarget,
      token: Date.now(),
    });
  };

  const handleDrawerSelect = (id: DrawerNavActionId) => {
    setActiveDrawerItemId(id);

    switch (id) {
      case 'home':
        handleStorefrontFilter('all', 'All', 'top', true);
        break;

      // 2. Collections
      case 'collections:all':
        handleStorefrontFilter('all', 'All', 'catalog', true);
        break;
      case 'collections:her':
        handleOpenAudienceCollection('girls');
        break;
      case 'collections:him':
        handleOpenAudienceCollection('boys');
        break;
      case 'collections:anyone':
        handleStorefrontFilter('anyone', 'All', 'catalog', true);
        break;
      case 'collections:modern-aesthetic':
        handleOpenStyleCollection('modern-aesthetic');
        break;
      case 'collections:luxury':
        handleOpenStyleCollection('luxury');
        break;
      case 'collections:cute-coquette':
        handleOpenStyleCollection('cute-coquette');
        break;
      case 'collections:minimalist':
        handleOpenStyleCollection('minimalist');
        break;
      case 'collections:hobby-interest':
        handleOpenStyleCollection('hobby-interest');
        break;
      case 'collections:personalised':
        handleOpenStyleCollection('personalised');
        break;

      // 3. Traditional Gifting
      case 'traditional:her':
        handleOpenStyleCollection('traditional-indian', 'Traditional Gifts for Her');
        break;
      case 'traditional:him':
        handleOpenStyleCollection('traditional-indian', 'Traditional Gifts for Him');
        break;
      case 'traditional:festive':
        handleOpenStyleCollection('traditional-indian', 'Festive Hampers');
        break;
      case 'traditional:wedding':
        handleOpenStyleCollection('traditional-indian', 'Wedding Hampers');
        break;
      case 'traditional:bridesmaid':
        handleOpenStyleCollection('traditional-indian', 'Bridesmaid Hampers');
        break;
      case 'traditional:diwali':
        handleOpenStyleCollection('traditional-indian', 'Diwali Hampers');
        break;
      case 'traditional:rakhi':
        handleOpenStyleCollection('traditional-indian', 'Rakhi Hampers');
        break;
      case 'traditional:housewarming':
        handleOpenStyleCollection('traditional-indian', 'Housewarming Hampers');
        break;
      case 'traditional:ethnic-accessories':
        handleOpenStyleCollection('traditional-indian', 'All', true);
        break;

      // 4. Corporate Gifting
      case 'corporate:hampers':
        handleOpenCorporate('hampers');
        break;
      case 'corporate:welcome-kits':
        handleOpenCorporate('welcome-kits');
        break;
      case 'corporate:client-appreciation':
        handleOpenCorporate('client-appreciation');
        break;
      case 'corporate:festive':
        handleOpenCorporate('festive');
        break;
      case 'corporate:bulk-orders':
        handleOpenCorporate('bulk-orders');
        break;
      case 'corporate:custom':
        handleOpenCorporate('custom');
        break;
      case 'corporate:enquiry':
        handleOpenCorporate('enquiry');
        break;

      // 5. Build Your Own
      case 'build:hamper':
        handleOpenBuilderWithStyle('All', 'anyone', 1, 'card');
        break;
      case 'build:personalise':
        handleOpenBuilderWithStyle('All', 'anyone', 3, 'card', 'build:personalise');
        break;
      case 'build:cards':
        handleOpenBuilderWithStyle('All', 'anyone', 3, 'card', 'build:cards');
        break;
      case 'build:memories':
        handleOpenBuilderWithStyle('All', 'anyone', 3, 'memories', 'build:memories');
        break;

      // 6. Shop by Occasion
      case 'occasion:birthday':
        handleStorefrontFilter('all', 'Birthday', 'catalog', true);
        break;
      case 'occasion:anniversary':
        handleStorefrontFilter('all', 'Anniversary', 'catalog', true);
        break;
      case 'occasion:wedding':
        handleStorefrontFilter('all', 'Wedding', 'catalog', true);
        break;
      case 'occasion:engagement':
        handleStorefrontFilter('all', 'Engagement', 'catalog', true);
        break;
      case 'occasion:valentines-day':
        handleStorefrontFilter('all', 'Valentine', 'catalog', true);
        break;
      case 'occasion:raksha-bandhan':
        handleOpenStyleCollection('traditional-indian', 'Rakhi Hampers', false, 'occasion:raksha-bandhan');
        break;
      case 'occasion:diwali':
        handleOpenStyleCollection('traditional-indian', 'Diwali Hampers', false, 'occasion:diwali');
        break;
      case 'occasion:christmas':
        handleStorefrontFilter('all', 'Christmas', 'catalog', true);
        break;
      case 'occasion:housewarming':
        handleOpenStyleCollection('traditional-indian', 'Housewarming Hampers', false, 'occasion:housewarming');
        break;
      case 'occasion:baby-shower':
        handleStorefrontFilter('all', 'Baby Shower', 'catalog', true);
        break;
      case 'occasion:graduation':
        handleStorefrontFilter('all', 'Graduation', 'catalog', true);
        break;
      case 'occasion:just-because':
        handleStorefrontFilter('all', 'Just Because', 'catalog', true);
        break;

      // 7. My Shopping
      case 'shopping:wishlist':
        handleNavigate('wishlist');
        break;
      case 'shopping:cart':
        setCartOpen(true);
        break;
      case 'shopping:recently-viewed':
        setInfoModal('recently-viewed');
        break;
      case 'shopping:orders':
        setAccountInitialTab('orders');
        setAccountTabToken((t) => t + 1);
        setActiveStyleCollection(null);
        setActiveAudienceCollection(null);
        setActiveView('tracking');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;

      // 8. My Account
      case 'account:profile':
        setAccountInitialTab('profile');
        setAccountTabToken((t) => t + 1);
        setActiveStyleCollection(null);
        setActiveAudienceCollection(null);
        setActiveView('account');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'account:addresses':
        if (!user) {
          setAuthModalOpen(true);
        } else {
          setAccountInitialTab('addresses');
          setAccountTabToken((t) => t + 1);
          setActiveStyleCollection(null);
          setActiveAudienceCollection(null);
          setActiveView('account');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      case 'account:auth':
        if (!user) {
          setAuthModalOpen(true);
        } else {
          setAccountInitialTab('profile');
          setAccountTabToken((t) => t + 1);
          setActiveStyleCollection(null);
          setActiveAudienceCollection(null);
          setActiveView('account');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;

      // 9. About NAZRANA
      case 'about:story':
        handleStorefrontFilter(undefined, undefined, 'about', false);
        break;
      case 'about:contact':
        setInfoModal('contact');
        break;
      case 'about:faqs':
        setInfoModal('faqs');
        break;
      case 'about:shipping':
        setInfoModal('shipping');
        break;
      case 'about:returns':
        setInfoModal('returns');
        break;
      case 'about:privacy':
        setInfoModal('privacy');
        break;
    }
  };

  const handleCustomizeHamperInBuilder = (hamper: HamperProduct) => {
    const matched = getBuilderItemsForHamper(hamper);
    setBuilderPresetRecipient(
      hamper.audience === 'boys' ? 'boy' : hamper.audience === 'girls' ? 'girl' : 'anyone'
    );
    setBuilderPresetStyle(hamper.isTraditional ? 'Traditional' : 'Modern');
    setBuilderPreloadedItems(matched.length > 0 ? matched : undefined);
    setActiveStyleCollection(null);
    setActiveAudienceCollection(null);
    setActiveView('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddItemToBuilder = (item: AudienceProductItem) => {
    setBuilderPresetRecipient(item.audience === 'boys' ? 'boy' : 'girl');
    setBuilderPresetStyle(item.isTraditional ? 'Traditional' : 'All');
    setBuilderPreloadedItems([audienceProductToBuilderItem(item)]);
    setActiveStyleCollection(null);
    setActiveAudienceCollection(null);
    setActiveView('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EC] text-[#403027]">
      <LoadingScreen visible={showSplash} />
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        wishlistCount={resolvedWishlistCount}
        isAdminUser={isAdminUser}
        onOpenCart={() => setCartOpen(true)}
        onOpenDrawer={() => setDrawerOpen(true)}
        isDrawerOpen={drawerOpen}
      />

      <NavigationDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeItemId={activeDrawerItemId}
        onSelectItem={handleDrawerSelect}
        userName={profile?.name || user?.displayName || null}
        isSignedIn={Boolean(user)}
        onOpenAuth={() => setAuthModalOpen(true)}
        wishlistCount={resolvedWishlistCount}
        cartCount={cartCount}
        recentlyViewedCount={recentlyViewedProducts.length}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 bg-[#403027] text-[#F8F3EC] border border-[#D9B7B0]/50 text-xs font-medium rounded-lg shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      <main className="flex-1">
        {activeView === 'storefront' && activeAudienceCollection && (
          <AudienceCollectionPage
            audience={activeAudienceCollection}
            products={products}
            wishlist={activeWishlist}
            onBack={() => {
              setActiveAudienceCollection(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchAudience={handleOpenAudienceCollection}
            onToggleWishlist={handleToggleWishlist}
            onAddHamperToCart={(product) => handleAddReadyHamper(product)}
            onAddIndividualToCart={handleAddIndividualProductToCart}
            onSelectProduct={handleOpenProduct}
            onCustomizeHamperInBuilder={handleCustomizeHamperInBuilder}
            onAddItemToBuilder={handleAddItemToBuilder}
            onOpenBuilderForAudience={(aud, style) =>
              handleOpenBuilderWithStyle(style || 'All', aud)
            }
          />
        )}

        {activeView === 'storefront' && !activeAudienceCollection && activeStyleCollection && (
          <StyleCollectionPage
            collectionId={activeStyleCollection}
            products={products}
            wishlist={activeWishlist}
            onBack={() => {
              setActiveStyleCollection(null);
              setScrollToEthnicAccessories(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectCollection={(id) => handleOpenStyleCollection(id)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(product) => handleAddReadyHamper(product)}
            onSelectProduct={handleOpenProduct}
            onGoToBuilder={(style) => handleOpenBuilderWithStyle(style || 'All')}
            initialSubcollection={activeTraditionalSub}
            subcollectionToken={traditionalSubToken}
            scrollToAccessories={scrollToEthnicAccessories}
          />
        )}

        {activeView === 'storefront' && !activeAudienceCollection && !activeStyleCollection && (
          <StorefrontHome
            products={products}
            wishlist={activeWishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(product) => handleAddReadyHamper(product)}
            onSelectProduct={handleOpenProduct}
            onGoToBuilder={handleOpenBuilderWithStyle}
            onOpenStyleCollection={(id) => handleOpenStyleCollection(id)}
            onOpenAudienceCollection={handleOpenAudienceCollection}
            onApplyPromoFromBanner={(code) => setPromoCodeFromBanner(code)}
            externalFilter={storefrontFilter}
          />
        )}

        {activeView === 'corporate' && (
          <CorporateGiftingPage
            initialTab={activeCorporateTab}
            products={products}
            wishlist={activeWishlist}
            onBack={() => handleNavigate('storefront')}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(product) => handleAddReadyHamper(product)}
            onSelectProduct={handleOpenProduct}
            onGoToBuilder={() => handleOpenBuilderWithStyle('All', 'anyone', 1, 'card')}
          />
        )}

        {activeView === 'builder' && (
          <HamperBuilder
            onAddCustomHamperToCart={handleAddCustomHamper}
            wishlist={activeWishlist}
            onToggleWishlist={handleToggleWishlist}
            initialStyleFilter={builderPresetStyle}
            initialRecipient={builderPresetRecipient}
            initialStep={builderInitialStep}
            initialPersonalTab={builderInitialPersonalTab}
            navToken={builderNavToken}
            preloadedItems={builderPreloadedItems}
            onPreloadConsumed={() => setBuilderPreloadedItems(undefined)}
          />
        )}

        {activeView === 'wishlist' && (
          <WishlistPage
            wishlistIds={activeWishlist}
            products={products}
            user={user}
            onToggleWishlist={handleToggleWishlist}
            onClearWishlist={handleClearWishlist}
            onAddHamperToCart={(product) => handleAddReadyHamper(product)}
            onAddIndividualToCart={handleAddIndividualProductToCart}
            onAddBuilderItemToCart={handleAddBuilderItemToCart}
            onMoveAllToCart={handleMoveAllWishlistToCart}
            onSelectProduct={handleOpenProduct}
            onExploreCollections={() => handleNavigate('storefront')}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {(activeView === 'tracking' || activeView === 'account') && (
          <CustomerAccountView
            mode={activeView}
            user={user}
            profile={profile}
            addresses={addresses}
            orders={userOrders}
            products={products}
            wishlist={activeWishlist}
            onOpenAuth={() => setAuthModalOpen(true)}
            onAddToCart={(product) => handleAddReadyHamper(product)}
            onAddIndividualToCart={handleAddIndividualProductToCart}
            onAddBuilderItemToCart={handleAddBuilderItemToCart}
            onToggleWishlist={handleToggleWishlist}
            onOpenWishlistPage={() => handleNavigate('wishlist')}
            initialTab={accountInitialTab}
            tabToken={accountTabToken}
          />
        )}

        {activeView === 'admin' && (
          <AdminDashboard
            user={user}
            isAdminUser={isAdminUser}
            products={products}
            overrides={overrides}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-[#E9DCCB] bg-[#F8F3EC] py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-xs text-[#755B49]">
          <div className="space-y-2">
            <NazranaLogo variant="footer" showTagline />
            <p className="text-[11px] text-[#755B49]/80 pt-1">
              Thoughtfully Curated Gift Hampers · Bespoke Boxes · Scheduled Delivery
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <button
              type="button"
              onClick={() => handleNavigate('storefront')}
              className="hover:text-[#403027] transition-colors"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleOpenAudienceCollection('boys')}
              className="hover:text-[#403027] transition-colors"
            >
              Boys Collection
            </button>
            <button
              type="button"
              onClick={() => handleOpenAudienceCollection('girls')}
              className="hover:text-[#403027] transition-colors"
            >
              Girls Collection
            </button>
            <button
              type="button"
              onClick={() => handleOpenStyleCollection('traditional-indian')}
              className="hover:text-[#403027] transition-colors"
            >
              Traditional Indian
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('builder')}
              className="hover:text-[#403027] transition-colors"
            >
              Build Hamper
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('wishlist')}
              className="hover:text-[#403027] transition-colors"
            >
              Wishlist
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('account')}
              className="hover:text-[#403027] transition-colors"
            >
              Account &amp; Orders
            </button>
            {isAdminUser && (
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className="hover:text-[#403027] transition-colors"
              >
                Admin Console
              </button>
            )}
          </div>
        </div>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? activeWishlist.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddReadyHamper}
        onCustomizeInBuilder={handleCustomizeHamperInBuilder}
        onClose={() => setSelectedProduct(null)}
      />

      <CartCheckoutDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        user={user}
        profile={profile}
        addresses={addresses}
        initialPromoCode={promoCodeFromBanner}
        onRequireAuth={() => setAuthModalOpen(true)}
        onOrderComplete={() => {
          setActiveView('tracking');
        }}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <InfoModal
        type={infoModal}
        onClose={() => setInfoModal(null)}
        onGoToCorporate={() => handleOpenCorporate('enquiry')}
        recentlyViewedProducts={recentlyViewedProducts}
        wishlist={activeWishlist}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={handleOpenProduct}
        onAddToCart={(product) => handleAddReadyHamper(product)}
        onClearRecentlyViewed={() => {
          setRecentlyViewedIds([]);
          showToast('Recently viewed history cleared');
        }}
      />
    </div>
  );
}
