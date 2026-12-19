export const DEFAULT_CURRENCY = 'INR' as const;
export const CURRENCY_SYMBOL = '₹';

export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 99;
export const GST_RATE = 0.05; // 5% GST included in MRP

export const LOYALTY_SPEND_PER_POINT = 10; // Earn 1 point per ₹10 spent
export const LOYALTY_POINTS_PER_UNIT = 100; // Redeem 100 points at a time
export const LOYALTY_VALUE_PER_UNIT = 100; // 100 points = ₹100 off
export const MONOGRAM_FEE_INR = 199;

export type BudgetFilter =
  | 'all'
  | 'under-299'
  | '300-499'
  | '500-999'
  | '1000-1499'
  | '1500-2499'
  | '2500-4999'
  | '5000-plus';

export const INR_BUDGET_OPTIONS: { id: BudgetFilter; label: string }[] = [
  { id: 'all', label: 'All Budgets' },
  { id: 'under-299', label: 'Under ₹299' },
  { id: '300-499', label: '₹300–₹499' },
  { id: '500-999', label: '₹500–₹999' },
  { id: '1000-1499', label: '₹1,000–₹1,499' },
  { id: '1500-2499', label: '₹1,500–₹2,499' },
  { id: '2500-4999', label: '₹2,500–₹4,999' },
  { id: '5000-plus', label: '₹5,000 and above' },
];

export function matchesBudgetFilter(price: number, filter: BudgetFilter): boolean {
  switch (filter) {
    case 'under-299':
      return price <= 299;
    case '300-499':
      return price >= 300 && price <= 499;
    case '500-999':
      return price >= 500 && price <= 999;
    case '1000-1499':
      return price >= 1000 && price <= 1499;
    case '1500-2499':
      return price >= 1500 && price <= 2499;
    case '2500-4999':
      return price >= 2500 && price <= 4999;
    case '5000-plus':
      return price >= 5000;
    default:
      return true;
  }
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: DEFAULT_CURRENCY,
    maximumFractionDigits: 0,
  }).format(safe);
}

export function computeIncludedGst(amount: number): number {
  const safe = Number.isFinite(amount) ? amount : 0;
  return Math.round(safe - safe / (1 + GST_RATE));
}
