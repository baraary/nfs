# Security Specification — Nafas Wellness

## 1. Data Invariants
1. **Strict Ownership**: Every document under `/users/{userId}`, `/users/{userId}/challenges/{challengeId}`, and `/users/{userId}/dailyLogs/{dateKey}` belongs strictly to the verified authenticated user whose `request.auth.uid == userId`.
2. **Master Gate Sync**: Subcollections (`challenges` and `dailyLogs`) require the parent `/users/{userId}` document to exist and match `uid == request.auth.uid`.
3. **Immutable Identity & Creation Time**: `uid`, `ownerId`, `dateKey`, and `createdAt` can never change after creation.
4. **Server Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
5. **Bounded Types & Sizes**: All strings have explicit `.size()` bounds; `completedIds` is bounded to `<= 30` items with element type validation; `progressMap` is bounded to `<= 30` keys; numeric targets/steps are within sane integer/number ranges (`> 0` and `<= 3600`).
6. **Zero PII Exposure**: No email, phone, or address fields are persisted in Firestore documents, and `allow list` on `/users` is strictly denied (`false`).

## 2. The Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: `GET /users/user1` without `request.auth` -> `PERMISSION_DENIED`.
2. **Cross-User Profile Spoof**: User `alice` creates `/users/bob` with `uid: "alice"` -> `PERMISSION_DENIED`.
3. **Unverified Email Write**: Authenticated user with `email_verified: false` writes `/users/alice` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: User `alice` creates `/users/alice` with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Client Timestamp Forgery**: User `alice` creates `/users/alice` with backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
6. **Oversized String Poisoning**: User `alice` updates `loveNote` with a 5,000-character string -> `PERMISSION_DENIED`.
7. **Invalid Theme Enum**: User `alice` sets `theme: "neon"` -> `PERMISSION_DENIED`.
8. **Path ID Poisoning**: User `alice` writes `/users/alice/challenges/bad$id!` -> `PERMISSION_DENIED`.
9. **Immutable Field Mutation**: User `alice` updates `/users/alice/challenges/squats` changing `ownerId` or `createdAt` -> `PERMISSION_DENIED`.
10. **Out-of-Bounds Target**: User `alice` creates challenge with `target: -5` or `target: 999999` -> `PERMISSION_DENIED`.
11. **Array Type / Size Poisoning**: User `alice` writes `completedIds` with 50 entries or non-string `[123]` -> `PERMISSION_DENIED`.
12. **Blanket Collection Scrape**: User `alice` runs `LIST /users` or `LIST /users/bob/challenges` -> `PERMISSION_DENIED`.
