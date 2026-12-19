# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **User Profile Ownership**: A `users/{userId}` document may only be read, created, or updated by the verified authenticated user whose `request.auth.uid == userId`, or by a verified Admin. Users cannot escalate their own privileges or inject arbitrary shadow fields.
2. **Saved Address Hierarchy**: Every `users/{userId}/addresses/{addressId}` document belongs strictly to an existing parent `users/{userId}` record and matches `userId == request.auth.uid`.
3. **Order Integrity**: An `orders/{orderId}` document can only be created by a verified authenticated user whose `request.auth.uid == incoming().userId`, with initial status `'confirmed'`, valid bounded item lists (`<= 20`), non-negative totals, and server-verified timestamps (`request.time`).
4. **Terminal State Locking**: Once an order reaches `'delivered'` or `'cancelled'`, non-admin users can never mutate it again. Customers can only transition their own order from `'confirmed'` to `'cancelled'`.
5. **Admin Isolation**: Only verified Admins (`email_verified == true` and matching the bootstrapped admin email or `/admins/{uid}` registry) can list all orders, advance fulfillment statuses, manage `catalogOverrides`, or read `corporateInquiries` and `newsletter` PII.
6. **Public Catalog Safety**: `catalogOverrides` is readable without PII exposure, and writable strictly by verified Admins.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on Order Creation**: `{ "userId": "victim_uid_123", "status": "confirmed", ... }` submitted by `attacker_uid`. Expected: `PERMISSION_DENIED`.
2. **Unverified Email Admin Spoof**: Token with `email: "bhopateshravani088@gmail.com"`, `email_verified: false` attempting `list` on `/orders`. Expected: `PERMISSION_DENIED`.
3. **Shadow Field Injection on Profile**: `{ "uid": "u1", "role": "admin", "isAdmin": true, ... }` on `/users/u1`. Expected: `PERMISSION_DENIED`.
4. **ID Poisoning**: Document ID > 128 chars or containing `../$bad` on `/orders/{orderId}`. Expected: `PERMISSION_DENIED`.
5. **Blanket User PII Read**: Authenticated user `u2` attempting `get` on `/users/u1` or `list` on `/users`. Expected: `PERMISSION_DENIED`.
6. **Blanket Order Query Scraping**: Authenticated user `u2` attempting `list` on `/orders` without `where('userId', '==', 'u2')`. Expected: `PERMISSION_DENIED`.
7. **State Shortcutting by Customer**: Customer updating their own order from `'confirmed'` directly to `'delivered'` or changing `paymentStatus` to `'paid'`. Expected: `PERMISSION_DENIED`.
8. **Terminal State Mutation**: Customer attempting to reopen or cancel an order whose existing `status` is `'delivered'`. Expected: `PERMISSION_DENIED`.
9. **Client Timestamp Forgery**: Creating an order with `createdAt` set to a backdated timestamp instead of `request.time`. Expected: `PERMISSION_DENIED`.
10. **Owner Transfer on Update**: Customer updating `orders/{id}` with `affectedKeys` or payload changing `userId` to another UID. Expected: `PERMISSION_DENIED`.
11. **Unbounded Array / Resource Exhaustion**: Order payload with 500 items or 10KB `giftNote` string. Expected: `PERMISSION_DENIED`.
12. **Unauthorized Catalog Mutation**: Non-admin authenticated user trying to write `/catalogOverrides/hamper_1` with `priceOverride: 0.01`. Expected: `PERMISSION_DENIED`.
