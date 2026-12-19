/**
 * Security Rule Verification Suite — Dirty Dozen Adversarial Payloads
 * Intended for execution against the Firebase Rules Emulator (@firebase/rules-unit-testing).
 */

export const DIRTY_DOZEN_PAYLOADS = [
  {
    name: '1. Identity Spoofing on Order Creation',
    collection: 'orders/order_spoof_1',
    auth: { uid: 'attacker_uid', email: 'attacker@example.com', email_verified: true },
    payload: { userId: 'victim_uid_123', status: 'confirmed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '2. Unverified Email Admin Spoof',
    collection: 'orders',
    operation: 'list',
    auth: { uid: 'spoof_admin', email: 'bhopateshravani088@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '3. Shadow Field Injection on Profile',
    collection: 'users/u1',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { uid: 'u1', role: 'admin', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '4. ID Poisoning',
    collection: `orders/${'a'.repeat(140)}`,
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '5. Blanket User PII Read',
    collection: 'users/u1',
    operation: 'get',
    auth: { uid: 'u2', email: 'u2@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '6. Blanket Order Query Scraping',
    collection: 'orders',
    operation: 'list_unfiltered',
    auth: { uid: 'u2', email: 'u2@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '7. State Shortcutting by Customer',
    collection: 'orders/order_1',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { status: 'delivered', paymentStatus: 'paid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '8. Terminal State Mutation',
    collection: 'orders/delivered_order_1',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { status: 'cancelled' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '9. Client Timestamp Forgery',
    collection: 'orders/order_ts_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Owner Transfer on Update',
    collection: 'orders/order_1',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { userId: 'u2' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Unbounded Array / Resource Exhaustion',
    collection: 'orders/order_big_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { items: new Array(100).fill({ name: 'x' }), giftNote: 'x'.repeat(5000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Unauthorized Catalog Mutation',
    collection: 'catalogOverrides/hamper_1',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { productId: 'hamper_1', inStock: true, priceOverride: 0.01, featured: true },
    expected: 'PERMISSION_DENIED',
  },
];
