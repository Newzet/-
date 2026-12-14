# Security Specification — Million Istighfar (المليون استغفار)

## 1. Data Invariants
1. A `UserProfile` at `/users/{userId}` can only be read, created, or updated by its authenticated owner (`request.auth.uid == userId`) with verified email, and `uid` must match `request.auth.uid` and remain immutable.
2. A `DailyLog` at `/users/{userId}/dailyLogs/{dateKey}` cannot exist without its parent `UserProfile`, must have `dateKey` matching `YYYY-MM-DD`, `uid == userId == request.auth.uid`, and `count` bounded `[0, 1000000]`.
3. A `ReminderSetting` at `/users/{userId}/reminders/{reminderId}` cannot exist without its parent `UserProfile`, must have valid `HH:MM` time, and belongs strictly to `userId`.
4. A `SupportTicket` at `/supportTickets/{ticketId}` can only be created by an authenticated user with `uid == request.auth.uid` and initial `status == 'received'`. Users can only list/get their own tickets (`resource.data.uid == request.auth.uid`), and only verified admins can update ticket `status` or `adminReply`.
5. No user can inject shadow fields, client-forged timestamps (`createdAt`/`updatedAt` must equal `request.time`), or unvalidated oversized strings/arrays.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Cross-User Profile Read**: User B attempts `get(/users/userA)` -> `PERMISSION_DENIED`.
2. **Identity Spoofing on Profile Create**: User A writes `/users/userA` with `uid: "userB"` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection**: User A writes `/users/userA` with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
4. **Client Timestamp Forgery**: User A creates `/users/userA` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` -> `PERMISSION_DENIED`.
5. **Unbounded Array Bomb**: User A writes `unlockedBadges` with 100 items or non-string element -> `PERMISSION_DENIED`.
6. **ID Poisoning**: User A writes `/users/userA/reminders/../../admin_hack` -> `PERMISSION_DENIED`.
7. **Orphaned Subcollection Write**: User A writes `/users/userA/dailyLogs/2026-12-07` before `/users/userA` exists -> `PERMISSION_DENIED`.
8. **Negative/Overflow Counter**: User A writes `totalIstighfar: -50` or `count: 999999999` -> `PERMISSION_DENIED`.
9. **Support Ticket Status Self-Elevation**: User A creates `/supportTickets/t1` with `status: "resolved"` -> `PERMISSION_DENIED`.
10. **Support Ticket Query Scraping**: User B runs `list(/supportTickets)` without `where('uid', '==', userB)` -> `PERMISSION_DENIED`.
11. **Immutable Field Mutation**: User A updates `/users/userA` attempting to change `createdAt` or `uid` -> `PERMISSION_DENIED`.
12. **Unverified Email Admin Spoof**: Attacker signs in with `email == adminEmail` and `email_verified == false` -> `PERMISSION_DENIED`.
