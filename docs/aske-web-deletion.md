# Aske Web deletion setup and verification

## Current integration contract

Aske Issue #185 and the current draft PR #186 (`feat/aske-account-recovery-deletion`, head `adc0191bde2e2d299c0a3b3d5328b9e0ee5e3da4`) are the contract source. The PR provides three App Check protected callables: `createWebDeletionNonce() -> { nonce, expiresAt, accountHint }`, `confirmWebDeletion({nonce}) -> {status: 'deleted'|'processing'}`, and `getWebDeletionStatus({nonce}) -> {status: 'invalid'|'pending'|'processing'|'deleted'}`. The site uses Firebase Web Auth email-link sign-in, then calls these functions through the Functions SDK in `asia-northeast1`; production App Check is enforced by the callable options.

The same page retains the `submitDeletionCode` HTTPS endpoint, accepting `{ code }` as JSON and returning 200 `{ status: 'deleted' }`, 202 `{ status: 'in_progress' }`, or 400 for invalid/expired/revoked codes. It sends the Web App Check token in `X-Firebase-AppCheck`. PR #186 verifies the code endpoint's App Check token in production and exact-origin CORS for `https://lh.tools`. The current source has no explicit IP-based rate limit for this endpoint; review abuse controls before enabling it publicly.

## Required hosting configuration

Populate ignored `config/aske/web-delete.js` only in the QA/hosting environment. Required fields: Firebase Web App `apiKey`, `authDomain`, `projectId`, `appId`; Firebase App Check Web reCAPTCHA Enterprise `appCheckSiteKey`; and deployed HTTPS `submitDeletionCode` `endpoint` in `asia-northeast1`. `authEmulator` and `functionsEmulator` are optional local-only values; never publish them or use production values in QA. The Firebase Web App and App Check registration must be provisioned for the approved Aske project. Missing config or failed in-memory Auth initialization keeps the forms disabled. No production Web App values, App Check site key, endpoint, or Firebase settings were provided or changed in this task.

## Authentication and deletion scope

The email route uses Firebase Web Auth email-link sign-in with `inMemoryPersistence` (`Persistence.NONE`). It does not save the address, action URL, ID token, or deletion nonce in browser storage or cookies, analytics, URL, or application logs. The action URL stays in memory and the browser history/address bar is immediately replaced with the clean page path. The page asks the user to enter the same address after opening the link. It uses an account-enumeration-neutral message. A `UserCredential.additionalUserInfo.isNewUser === true` Auth user is deleted and signed out before any deletion callable is called. If creation metadata is missing, the client signs out and stops without calling a deletion function; it does not risk deleting an existing Auth user based on incomplete metadata. Existing profile/provider/email/UID and fresh-auth verification is repeated by PR #186 before issuing/confirming the nonce.

The user sees only the masked `accountHint`, then the deletion scope and a required explicit confirmation checkbox. Deletion covers the sharing display name, streak, friendships, invitations, Firebase sharing account, and linked credential. It does not delete device workout history, templates, settings, backups, or the other participant's account. Codes, email addresses, action links, ID tokens, and nonces are never put in URLs or logged by this page; code is sent only in a JSON POST body and its field is cleared after each attempt.

## Verification record

- Site PR #264 stays a draft on branch `lh-kyoko/aske-web-account-deletion`; the existing base site branch was left untouched.
- Offline Node VM mocks exercised linked existing-email sign-in, immediate URL scrubbing, masked account display, explicit confirmation and success, new/missing-user metadata cleanup, expired/reused link errors, and code-path App Check header/payload/input clearing. Only fictional `.test` values were used; no email was sent.
- The local QA process from the earlier attempt was stuck waiting on servers that occupied ports 8000 and 8788; it was stopped before the VM tests. A fresh exact-head PR #186 `demo-aske` emulator attempt could not start because the installed Firebase CLI requires JDK 21+, while this machine has an older JDK. The temporary PR worktree and its symlinks were removed afterward.
- Aske PR #186's latest GitHub CI checks (`validate`, `firebase`) completed successfully. Those CI checks cover Aske backend/emulator behavior, not site browser integration or real Web App Check attestation.
- No real Firebase account, production credentials, production settings, deployment, publication, or merge was accessed or changed.

Callable invocations use the Firebase Functions SDK, which automatically attaches the Auth and App Check tokens when available ([Firebase callable functions](https://firebase.google.com/docs/functions/callable)); the code endpoint adds its App Check token in `X-Firebase-AppCheck` ([Firebase custom backend guide](https://firebase.google.com/docs/app-check/web/custom-resource)). Before public activation, provision the approved Web App and App Check app/site key, set the deployed code endpoint, allow the site auth domain, and verify production App Check, exact-origin CORS, request-body log redaction, and retry-safe deletion behavior.
