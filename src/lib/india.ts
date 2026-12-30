export const INDIAN_STATES: string[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export const INDIAN_BANKS: string[] = [
  'State Bank of India (SBI)',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Punjab National Bank',
  'Bank of Baroda',
];

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidIndianPinCode(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return /^[1-9]\d{5}$/.test(digits);
}

export interface PinServiceabilityResult {
  valid: boolean;
  serviceable: boolean;
  codAvailable: boolean;
  estimateLabel: string;
  regionLabel: string;
}

/**
 * Sample Indian postal circle estimate (non-binding preview until courier API is wired).
 */
export function estimateDeliveryByPinCode(raw: string): PinServiceabilityResult {
  const pin = raw.replace(/\D/g, '');
  if (!isValidIndianPinCode(pin)) {
    return {
      valid: false,
      serviceable: false,
      codAvailable: false,
      estimateLabel: 'Enter a valid 6-digit Indian PIN code',
      regionLabel: '',
    };
  }

  const prefix2 = pin.slice(0, 2);
  const metroPrefixes = new Set(['11', '12', '20', '40', '41', '50', '56', '60', '70', '38', '30']);
  const remotePrefixes = new Set(['19', '78', '79', '74', '18']);

  if (metroPrefixes.has(prefix2)) {
    return {
      valid: true,
      serviceable: true,
      codAvailable: true,
      estimateLabel: 'Estimated 2–4 business days (sample estimate)',
      regionLabel: 'Major City Zone',
    };
  }

  if (remotePrefixes.has(prefix2)) {
    return {
      valid: true,
      serviceable: true,
      codAvailable: false,
      estimateLabel: 'Estimated 5–8 business days · Prepaid recommended',
      regionLabel: 'Extended Zone',
    };
  }

  return {
    valid: true,
    serviceable: true,
    codAvailable: true,
    estimateLabel: 'Estimated 3–6 business days (sample estimate)',
    regionLabel: 'Standard India Zone',
  };
}
