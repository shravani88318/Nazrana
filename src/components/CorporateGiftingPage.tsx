import React, { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Gift,
  Package,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react';
import { formatINR } from '../lib/currency';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { HamperProduct } from '../types/hamper';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

export type CorporateSectionTab =
  | 'hampers'
  | 'welcome-kits'
  | 'client-appreciation'
  | 'festive'
  | 'bulk-orders'
  | 'custom'
  | 'enquiry';

interface CorporateGiftingPageProps {
  initialTab?: CorporateSectionTab;
  products: HamperProduct[];
  wishlist: string[];
  onBack: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: HamperProduct) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onGoToBuilder: () => void;
}

const CORP_TABS: {
  id: CorporateSectionTab;
  label: string;
  tagline: string;
  defaultOccasion: string;
}[] = [
  {
    id: 'hampers',
    label: 'Corporate Hampers',
    tagline: 'Signature curated boxes crafted for boardrooms, milestones, and executive gifting.',
    defaultOccasion: 'Corporate Hampers',
  },
  {
    id: 'welcome-kits',
    label: 'Employee Welcome Kits',
    tagline: 'Warm, aesthetic onboarding kits designed to make every new hire feel valued on day one.',
    defaultOccasion: 'Employee Welcome Kits',
  },
  {
    id: 'client-appreciation',
    label: 'Client Appreciation Gifts',
    tagline: 'Refined thank-you hampers that strengthen long-term client and partner relationships.',
    defaultOccasion: 'Client Appreciation',
  },
  {
    id: 'festive',
    label: 'Festive Corporate Gifts',
    tagline: 'Diwali, New Year, and seasonal hampers uniting contemporary luxury and Indian warmth.',
    defaultOccasion: 'Festive Corporate Gifting',
  },
  {
    id: 'bulk-orders',
    label: 'Bulk Orders',
    tagline: 'Coordinated pan-India dispatches with volume pricing starting from 15+ hampers.',
    defaultOccasion: 'Bulk Corporate Order',
  },
  {
    id: 'custom',
    label: 'Custom Corporate Hampers',
    tagline: 'Co-branded sleeves, custom ribbons, wax seals, and printed greeting cards tailored to your brand.',
    defaultOccasion: 'Custom Branded Hampers',
  },
  {
    id: 'enquiry',
    label: 'Corporate Enquiry',
    tagline: 'Share your quantity, budget, and timeline for a tailored proposal within 24 hours.',
    defaultOccasion: 'General Corporate Enquiry',
  },
];

export const CorporateGiftingPage: React.FC<CorporateGiftingPageProps> = ({
  initialTab = 'hampers',
  products,
  wishlist,
  onBack,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onGoToBuilder,
}) => {
  const [activeTab, setActiveTab] = useState<CorporateSectionTab>(initialTab);

  const [corpCompany, setCorpCompany] = useState('');
  const [corpContact, setCorpContact] = useState('');
  const [corpEmail, setCorpEmail] = useState('');
  const [corpMobile, setCorpMobile] = useState('');
  const [corpQty, setCorpQty] = useState(25);
  const [corpBudget, setCorpBudget] = useState(2499);
  const [corpOccasion, setCorpOccasion] = useState(
    CORP_TABS.find((t) => t.id === initialTab)?.defaultOccasion || 'Client Appreciation'
  );
  const [corpNotes, setCorpNotes] = useState('');
  const [corpBusy, setCorpBusy] = useState(false);
  const [corpDone, setCorpDone] = useState(false);
  const [corpError, setCorpError] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
    const tabMeta = CORP_TABS.find((t) => t.id === initialTab);
    if (tabMeta) {
      setCorpOccasion(tabMeta.defaultOccasion);
    }
    if (initialTab === 'enquiry' || initialTab === 'bulk-orders') {
      setTimeout(() => {
        document.getElementById('corporate-enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [initialTab]);

  const currentMeta = CORP_TABS.find((t) => t.id === activeTab) || CORP_TABS[0];

  const curatedCorporateProducts = useMemo(() => {
    const corpFirst = products.filter((p) => {
      if (activeTab === 'festive') {
        return p.occasions.includes('Festival') || p.isTraditional;
      }
      if (activeTab === 'welcome-kits') {
        return (
          p.styleCollection === 'minimalist' ||
          p.styleCollection === 'modern-aesthetic' ||
          p.occasions.includes('Corporate') ||
          p.occasions.includes('Thank You')
        );
      }
      if (activeTab === 'client-appreciation') {
        return (
          p.styleCollection === 'luxury' ||
          p.occasions.includes('Corporate') ||
          p.occasions.includes('Thank You')
        );
      }
      return (
        p.occasions.includes('Corporate') ||
        p.occasions.includes('Thank You') ||
        p.styleCollection === 'luxury' ||
        p.styleCollection === 'minimalist'
      );
    });
    const list = corpFirst.length >= 6 ? corpFirst : products;
    return [...list].sort((a, b) => b.popularity - a.popularity).slice(0, 9);
  }, [products, activeTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCorpBusy(true);
    setCorpError('');
    try {
      await addDoc(collection(db, 'corporateInquiries'), {
        companyName: corpCompany.trim().slice(0, 120),
        contactName: corpContact.trim().slice(0, 100),
        email: corpEmail.trim().slice(0, 160),
        mobile: corpMobile.trim().slice(0, 24),
        quantity: Number(corpQty) || 15,
        budgetPerHamper: Number(corpBudget) || 1499,
        occasion: corpOccasion.trim().slice(0, 80),
        notes: corpNotes.trim().slice(0, 600),
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setCorpDone(true);
      setCorpCompany('');
      setCorpContact('');
      setCorpEmail('');
      setCorpMobile('');
      setCorpNotes('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'corporateInquiries');
      } catch {
        setCorpError('Unable to submit enquiry right now. Please try again.');
      }
    } finally {
      setCorpBusy(false);
    }
  };

  return (
    <div className="bg-[#F8F3EC] min-h-screen">
      {/* Breadcrumb & Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#755B49] hover:text-[#403027] mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white border border-[#E9DCCB] rounded-2xl overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-4">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#755B49] font-medium">
              <Briefcase className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
              <span>NAZRANA Corporate Gifting</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#403027] leading-[1.08]">
              {currentMeta.label}
            </h1>
            <p className="text-sm sm:text-base text-[#755B49] max-w-xl leading-relaxed">
              {currentMeta.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('corporate-enquiry-form')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#403027] text-[#F8F3EC] text-xs font-medium rounded-lg hover:bg-[#5A4437] transition-colors"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onGoToBuilder}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F8F3EC] border border-[#E9DCCB] text-[#403027] text-xs font-medium rounded-lg hover:bg-[#E9DCCB]/60 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                <span>Build Custom Box</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#403027] text-[#F8F3EC] p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D9B7B0] font-medium mb-4">
                Why Teams Choose NAZRANA
              </p>
              <ul className="space-y-3.5 text-sm text-[#F8F3EC]/90">
                <li className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-[#E9DCCB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Custom brand sleeves, satin ribbons &amp; embossed monogram wax seals</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#E9DCCB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Tiered volume pricing starting from 15 hampers upwards</span>
                </li>
                <li className="flex items-start gap-3">
                  <Package className="w-4 h-4 text-[#E9DCCB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Multi-address doorstep delivery across India with GST invoicing</span>
                </li>
                <li className="flex items-start gap-3">
                  <Gift className="w-4 h-4 text-[#E9DCCB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Dedicated gifting concierge with 24-hour proposal turnaround</span>
                </li>
              </ul>
            </div>
            <p className="font-display italic text-sm text-[#E9DCCB]">
              A Feeling, Beautifully Wrapped.
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CORP_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setCorpOccasion(tab.defaultOccasion);
                  if (tab.id === 'enquiry') {
                    document
                      .getElementById('corporate-enquiry-form')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#403027] text-[#F8F3EC] border-[#403027]'
                    : 'bg-white text-[#755B49] border-[#E9DCCB] hover:border-[#B5A394] hover:text-[#403027]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Bulk Tier Highlights */}
      {activeTab === 'bulk-orders' && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-10">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { tier: '15–49 Hampers', perk: 'Up to 10% volume savings + printed logo note cards' },
              { tier: '50–149 Hampers', perk: 'Up to 15% savings + custom satin ribbon colours' },
              { tier: '150+ Hampers', perk: 'Bespoke pricing + branded sleeves & dedicated manager' },
            ].map((item) => (
              <div
                key={item.tier}
                className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-1.5"
              >
                <p className="font-display text-2xl text-[#403027]">{item.tier}</p>
                <p className="text-xs text-[#755B49] leading-relaxed">{item.perk}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Curated Corporate Hampers Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium mb-1">
              Recommended Selection
            </p>
            <h2 className="font-display text-3xl text-[#403027]">
              Ready for Bulk &amp; Branded Customisation
            </h2>
          </div>
          <p className="text-xs text-[#755B49]">
            {curatedCorporateProducts.length} curated options · Inclusive of 5% GST
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {curatedCorporateProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white border border-[#E9DCCB] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] bg-[#F2EDE6] overflow-hidden">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="w-full h-full block text-left"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="absolute top-3 right-3 z-10">
                  <WishlistHeartButton
                    active={wishlist.includes(product.id)}
                    onToggle={() => onToggleWishlist(product.id)}
                    productName={product.name}
                    size="md"
                  />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#755B49]">{product.category}</p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="font-display text-xl text-[#403027] text-left leading-snug hover:underline mt-0.5"
                  >
                    {product.name}
                  </button>
                  <p className="text-xs text-[#755B49] mt-1 line-clamp-2">{product.subtitle}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#E9DCCB]/70">
                  <span className="text-base font-semibold text-[#403027] tabular-nums">
                    {formatINR(product.priceINR ?? product.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#403027] text-[#F8F3EC] text-xs font-medium rounded-lg hover:bg-[#5A4437] transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Sample</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Corporate Enquiry Form */}
      <section
        id="corporate-enquiry-form"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16"
      >
        <div className="bg-white border border-[#E9DCCB] rounded-2xl p-6 sm:p-10">
          <div className="max-w-2xl mb-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium mb-1">
              Corporate Enquiry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#403027]">
              Request a Tailored Proposal
            </h2>
            <p className="text-sm text-[#755B49] mt-1">
              Tell us about your team, occasion, and estimated budget. Our concierge replies within 1 business day.
            </p>
          </div>

          {corpDone ? (
            <div className="bg-[#F8F3EC] border border-[#E9DCCB] rounded-xl p-6 flex items-start gap-3">
              <Check className="w-5 h-5 text-[#755B49] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#403027]">
                  Thank you! Your corporate enquiry has been received.
                </p>
                <p className="text-xs text-[#755B49]">
                  Our gifting team will send curated options and bulk pricing to your email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setCorpDone(false)}
                  className="text-xs font-medium text-[#403027] underline underline-offset-2 pt-1"
                >
                  Submit another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cg-company" className="block text-xs font-medium mb-1 text-[#403027]">
                  Company Name
                </label>
                <input
                  id="cg-company"
                  required
                  maxLength={120}
                  value={corpCompany}
                  onChange={(e) => setCorpCompany(e.target.value)}
                  placeholder="Acme Studios Pvt. Ltd."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
              </div>
              <div>
                <label htmlFor="cg-contact" className="block text-xs font-medium mb-1 text-[#403027]">
                  Contact Person
                </label>
                <input
                  id="cg-contact"
                  required
                  maxLength={100}
                  value={corpContact}
                  onChange={(e) => setCorpContact(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
              </div>
              <div>
                <label htmlFor="cg-email" className="block text-xs font-medium mb-1 text-[#403027]">
                  Work Email
                </label>
                <input
                  id="cg-email"
                  type="email"
                  required
                  maxLength={160}
                  value={corpEmail}
                  onChange={(e) => setCorpEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
              </div>
              <div>
                <label htmlFor="cg-mobile" className="block text-xs font-medium mb-1 text-[#403027]">
                  Phone Number
                </label>
                <input
                  id="cg-mobile"
                  type="tel"
                  required
                  maxLength={24}
                  value={corpMobile}
                  onChange={(e) => setCorpMobile(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
              </div>
              <div>
                <label htmlFor="cg-qty" className="block text-xs font-medium mb-1 text-[#403027]">
                  Estimated Quantity
                </label>
                <input
                  id="cg-qty"
                  type="number"
                  min={1}
                  max={10000}
                  required
                  value={corpQty}
                  onChange={(e) => setCorpQty(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#755B49]"
                />
              </div>
              <div>
                <label htmlFor="cg-budget" className="block text-xs font-medium mb-1 text-[#403027]">
                  Budget per Hamper (₹)
                </label>
                <input
                  id="cg-budget"
                  type="number"
                  min={100}
                  max={100000}
                  required
                  value={corpBudget}
                  onChange={(e) => setCorpBudget(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#755B49]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cg-occasion" className="block text-xs font-medium mb-1 text-[#403027]">
                  Occasion &amp; Branding Notes
                </label>
                <input
                  id="cg-occasion"
                  required
                  maxLength={80}
                  value={corpOccasion}
                  onChange={(e) => setCorpOccasion(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg mb-3 focus:outline-none focus:border-[#755B49]"
                />
                <textarea
                  rows={3}
                  maxLength={600}
                  value={corpNotes}
                  onChange={(e) => setCorpNotes(e.target.value)}
                  placeholder="Share preferred delivery timeline, custom logo ribbons, wax seals, or dietary notes..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
              </div>
              {corpError && (
                <p className="sm:col-span-2 text-xs text-[#8E3B46]">{corpError}</p>
              )}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={corpBusy}
                  className="px-6 py-3 bg-[#403027] text-[#F8F3EC] text-sm font-medium rounded-lg hover:bg-[#5A4437] disabled:opacity-50 transition-colors"
                >
                  {corpBusy ? 'Submitting Enquiry...' : 'Submit Corporate Enquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
