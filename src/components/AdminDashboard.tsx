import React, { useEffect, useMemo, useState } from 'react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { Check, Lock, Search, ShieldCheck, Truck } from 'lucide-react';
import { formatINR } from '../lib/currency';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  CatalogOverride,
  CorporateInquiry,
  HamperProduct,
  OrderRecord,
  OrderStatus,
} from '../types/hamper';

interface AdminDashboardProps {
  user: User | null;
  isAdminUser: boolean;
  products: HamperProduct[];
  overrides: Record<string, CatalogOverride>;
  onOpenAuth: () => void;
}

const ORDER_STATUSES: OrderStatus[] = [
  'confirmed',
  'crafting',
  'quality_check',
  'out_for_delivery',
  'delivered',
  'cancelled',
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  isAdminUser,
  products,
  overrides,
  onOpenAuth,
}) => {
  const [adminTab, setAdminTab] = useState<'orders' | 'catalog' | 'corporate'>('orders');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [inquiries, setInquiries] = useState<CorporateInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<OrderStatus>('confirmed');
  const [savingOrder, setSavingOrder] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState('');

  useEffect(() => {
    if (!user || !user.emailVerified || !isAdminUser) return;

    const ordersPath = 'orders';
    const qOrders = query(
      collection(db, ordersPath),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const unsubOrders = onSnapshot(
      qOrders,
      (snap) => {
        const list: OrderRecord[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<OrderRecord, 'id'>),
        }));
        setOrders(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, ordersPath);
      }
    );

    const corpPath = 'corporateInquiries';
    const qCorp = query(
      collection(db, corpPath),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const unsubCorp = onSnapshot(
      qCorp,
      (snap) => {
        const list: CorporateInquiry[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<CorporateInquiry, 'id'>),
        }));
        setInquiries(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, corpPath);
      }
    );

    return () => {
      unsubOrders();
      unsubCorp();
    };
  }, [user, isAdminUser]);

  const kpis = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const active = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled');
    const revenue = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const scheduledToday = orders.filter((o) => o.deliveryDate === today && o.status !== 'cancelled');
    const pendingCraft = orders.filter((o) => o.status === 'confirmed' || o.status === 'crafting');
    return {
      revenue,
      activeCount: active.length,
      scheduledTodayCount: scheduledToday.length,
      pendingCraftCount: pendingCraft.length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (
        q &&
        !o.orderNumber.toLowerCase().includes(q) &&
        !o.customerName.toLowerCase().includes(q) &&
        !o.customerEmail.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, statusFilter, searchTerm]);

  const handleSelectOrder = (order: OrderRecord) => {
    setSelectedOrder(order);
    setStatusDraft(order.status);
    setNoteDraft(order.trackingNote);
    setSavedFeedback('');
  };

  const handleSaveOrderProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSavingOrder(true);
    const path = `orders/${selectedOrder.id}`;
    try {
      await updateDoc(doc(db, path), {
        status: statusDraft,
        trackingNote: noteDraft.trim().slice(0, 300),
        updatedAt: serverTimestamp(),
      });
      setSelectedOrder({ ...selectedOrder, status: statusDraft, trackingNote: noteDraft.trim() });
      setSavedFeedback('Live tracking updated');
      setTimeout(() => setSavedFeedback(''), 2400);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setSavingOrder(false);
    }
  };

  const handleToggleStock = async (product: HamperProduct) => {
    const existing = overrides[product.id];
    const path = `catalogOverrides/${product.id}`;
    try {
      await setDoc(doc(db, path), {
        productId: product.id,
        inStock: !(existing ? existing.inStock : product.inStock),
        priceOverride: existing ? existing.priceOverride : product.price,
        featured: existing ? existing.featured : product.tag === 'Featured',
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const handleUpdateInquiryStatus = async (
    inquiryId: string,
    nextStatus: CorporateInquiry['status']
  ) => {
    const path = `corporateInquiries/${inquiryId}`;
    try {
      await updateDoc(doc(db, path), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  if (!user || !user.emailVerified || !isAdminUser) {
    return (
      <section className="max-w-[820px] mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-[#E6DFD5] rounded-2xl p-10 text-center space-y-4">
          <Lock className="w-8 h-8 text-[#9C7A47] mx-auto" />
          <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium">
            Operations &amp; Fulfillment Console
          </p>
          <h1 className="font-display text-4xl text-[#1E1B18]">
            Administrator Access Required
          </h1>
          <p className="text-sm text-[#6B625B] max-w-md mx-auto">
            This portal is strictly restricted to the authorised store administrator email ID.
            Please sign in with that verified account to manage orders, inventory, and enquiries.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-6 py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors"
          >
            {user ? 'Switch Account' : 'Sign In as Administrator'}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E6DFD5]">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Administrator Live Operations</span>
          </p>
          <h1 className="font-display text-4xl text-[#1E1B18] mt-1">
            Real-Time Order Tracking Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F2EDE6] border border-[#E6DFD5] rounded-xl w-fit">
          {[
            { id: 'orders' as const, label: `Live Orders (${orders.length})` },
            { id: 'catalog' as const, label: 'Inventory' },
            { id: 'corporate' as const, label: `Corporate (${inquiries.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAdminTab(tab.id)}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                adminTab === tab.id
                  ? 'bg-white text-[#1E1B18] shadow-xs'
                  : 'text-[#6B625B] hover:text-[#1E1B18]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: formatINR(kpis.revenue) },
          { label: 'Active Orders', value: String(kpis.activeCount) },
          { label: 'Scheduled Today', value: String(kpis.scheduledTodayCount) },
          { label: 'Pending Craft / Dispatch', value: String(kpis.pendingCraftCount) },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-[#E6DFD5] rounded-xl p-5">
            <p className="text-xs text-[#6B625B]">{kpi.label}</p>
            <p className="font-display text-3xl text-[#1E1B18] mt-1 tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      {adminTab === 'orders' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E6DFD5] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-[#9C7A47] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search order # or customer..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
                className="px-3 py-2 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              >
                <option value="all">All Statuses</option>
                {ORDER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#6B625B]">
                No orders match the current filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6DFD5] text-[#6B625B]">
                      <th className="py-2.5 pr-3 font-medium">Order</th>
                      <th className="py-2.5 pr-3 font-medium">Customer</th>
                      <th className="py-2.5 pr-3 font-medium">Delivery</th>
                      <th className="py-2.5 pr-3 font-medium">Status</th>
                      <th className="py-2.5 text-right font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6DFD5]">
                    {filteredOrders.map((ord) => {
                      const active = selectedOrder?.id === ord.id;
                      return (
                        <tr
                          key={ord.id}
                          onClick={() => handleSelectOrder(ord)}
                          className={`cursor-pointer transition-colors ${
                            active ? 'bg-[#F2EDE6]' : 'hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <td className="py-3 pr-3 font-mono font-semibold text-[#1E1B18]">
                            {ord.orderNumber}
                          </td>
                          <td className="py-3 pr-3">
                            <p className="font-semibold text-[#1E1B18]">{ord.customerName}</p>
                            <p className="text-[11px] text-[#6B625B]">{ord.items.length} item(s)</p>
                          </td>
                          <td className="py-3 pr-3 tabular-nums text-[#6B625B]">
                            {ord.deliveryDate}
                          </td>
                          <td className="py-3 pr-3 capitalize text-[#9C7A47] font-medium">
                            {ord.status.replace(/_/g, ' ')}
                          </td>
                          <td className="py-3 text-right font-semibold tabular-nums text-[#403027]">
                            {formatINR(ord.totalAmount)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E6DFD5] rounded-2xl p-6">
            {!selectedOrder ? (
              <div className="py-12 text-center">
                <Truck className="w-7 h-7 text-[#9C7A47] mx-auto mb-2" />
                <p className="font-display text-2xl text-[#1E1B18]">Select an Order</p>
                <p className="text-xs text-[#6B625B] mt-1">
                  Click any order in the queue to inspect custom hamper contents and update live
                  fulfillment status.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSaveOrderProgress} className="space-y-4">
                <div className="pb-3 border-b border-[#E6DFD5] flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#9C7A47] font-semibold">
                      {selectedOrder.orderNumber}
                    </p>
                    <h3 className="font-display text-2xl text-[#1E1B18]">
                      {selectedOrder.customerName}
                    </h3>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-[#403027]">
                    {formatINR(selectedOrder.totalAmount)}
                  </span>
                </div>

                <div className="text-xs text-[#6B625B] space-y-1">
                  <p>
                    <strong className="text-[#1E1B18]">Scheduled:</strong>{' '}
                    {selectedOrder.deliveryDate} · {selectedOrder.deliverySlot}
                  </p>
                  <p>
                    <strong className="text-[#1E1B18]">Destination:</strong>{' '}
                    {selectedOrder.deliveryAddress.recipientName},{' '}
                    {selectedOrder.deliveryAddress.street}, {selectedOrder.deliveryAddress.city},{' '}
                    {selectedOrder.deliveryAddress.state} {selectedOrder.deliveryAddress.postalCode}
                  </p>
                  {selectedOrder.giftNote && (
                    <p>
                      <strong className="text-[#1E1B18]">Gift Note:</strong> {selectedOrder.giftNote}
                    </p>
                  )}
                </div>

                <div className="bg-[#FAF8F5] border border-[#E6DFD5] rounded-xl p-3 space-y-1.5 text-xs">
                  <p className="font-semibold text-[#1E1B18]">Order Manifest</p>
                  {selectedOrder.items.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="text-[#554D46]">
                      {item.quantity}× <strong>{item.name}</strong> — {item.summary}
                    </div>
                  ))}
                  {selectedOrder.giftWrapping && (
                    <div className="pt-1.5 mt-1.5 border-t border-[#E6DFD5] text-[#554D46]">
                      <strong>Presentation:</strong> {selectedOrder.giftWrapping.paperName} ·{' '}
                      {selectedOrder.giftWrapping.ribbonName}
                      {selectedOrder.giftWrapping.waxSealEnabled
                        ? ` · ${selectedOrder.giftWrapping.waxSealColorName} Wax Seal (${
                            selectedOrder.giftWrapping.waxSealMotif === 'monogram'
                              ? `Monogram "${selectedOrder.giftWrapping.waxSealMonogram || 'NZ'}"`
                              : selectedOrder.giftWrapping.waxSealMotif
                          })`
                        : ' · Signature Foil Seal'}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="adm-status" className="block text-xs font-medium text-[#1E1B18] mb-1">
                    Fulfillment Stage
                  </label>
                  <select
                    id="adm-status"
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value as OrderStatus)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg capitalize text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="adm-note" className="block text-xs font-medium text-[#1E1B18] mb-1">
                    Live Customer Tracking Update
                  </label>
                  <textarea
                    id="adm-note"
                    rows={2}
                    maxLength={300}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={savingOrder}
                    className="px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B] disabled:opacity-50 transition-colors"
                  >
                    {savingOrder ? 'Syncing...' : 'Update Tracking Status'}
                  </button>
                  {savedFeedback && (
                    <span className="text-xs text-[#9C7A47] inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> {savedFeedback}
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {adminTab === 'catalog' && (
        <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6">
          <h2 className="font-display text-2xl text-[#1E1B18] mb-4">
            Ready-Made Hamper Availability
          </h2>
          <div className="divide-y divide-[#E6DFD5]">
            {products.map((p) => (
              <div
                key={p.id}
                className="py-3.5 flex flex-wrap items-center justify-between gap-4 text-sm"
              >
                <div>
                  <p className="font-semibold text-[#1E1B18]">{p.name}</p>
                  <p className="text-xs text-[#6B625B]">
                    {p.category} · {formatINR(p.priceINR ?? p.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleStock(p)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    p.inStock
                      ? 'bg-[#EEF3EE] border-[#C6D6C6] text-[#2E4D31]'
                      : 'bg-[#F7EFEF] border-[#D8B8B8] text-[#8E3B46]'
                  }`}
                >
                  {p.inStock ? 'In Stock (Click to Pause)' : 'Paused (Click to Restock)'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {adminTab === 'corporate' && (
        <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-2xl text-[#1E1B18]">
            Corporate Gifting Bulk Inquiries
          </h2>
          {inquiries.length === 0 ? (
            <p className="text-sm text-[#6B625B]">No corporate inquiries submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6DFD5] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1E1B18]">
                      {inq.companyName} · {inq.quantity} hampers ({formatINR(inq.budgetPerHamper)}/ea)
                    </p>
                    <p className="text-xs text-[#6B625B]">
                      {inq.contactName} ({inq.email} · {inq.mobile}) · {inq.occasion}
                    </p>
                    {inq.notes && <p className="text-xs text-[#554D46] mt-1">{inq.notes}</p>}
                  </div>
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      handleUpdateInquiryStatus(
                        inq.id,
                        e.target.value as CorporateInquiry['status']
                      )
                    }
                    className="px-3 py-1.5 text-xs bg-white border border-[#E6DFD5] rounded-lg capitalize text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
