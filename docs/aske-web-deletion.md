# Aske Web deletion setup and verification

## Current integration contract

Aske Issue #185 and the current draft PR #186 (head 01228f9aa7f406e2a39916a5c53e3699b435575f) are the contract source. The PR provides three App Check protected callables: createWebDeletionNonce returns nonce, expiresAt, and accountHint; confirmWebDeletion accepts nonce and returns deleted or processing; getWebDeletionStatus accepts nonce and returns invalid, pending, processing, or deleted. The site uses Firebase Web Auth email-link sign-in, then calls these Functions SDK methods through the explicit asia-northeast1 service instance. The service region is selected with app.functions('asia-northeast1'); the namespaced firebase.functions(app, region) call silently falls back to us-central1.

The same page retains the `submitDeletionCode` HTTPS endpoint, accepting `{ code }` as JSON and returning 200 `{ status: 'deleted' }`, 202 `{ status: 'in_progress' }`, or 400 for invalid/expired/revoked codes. It sends the Web App Check token in `X-Firebase-AppCheck`. PR #186 verifies the code endpoint's App Check token in production and exact-origin CORS for `https://lh.tools`. The current source has no explicit IP-based rate limit for this endpoint; review abuse controls before enabling it publicly.

## Required hosting configuration

The ignored config/aske/web-delete.js contains the approved browser-public Firebase Web App fields (apiKey, authDomain, projectId, appId) and App Check site key. It has been generated locally from the Firebase Management API Web App configuration and the registered reCAPTCHA Enterprise App Check config using the handoff method in Aske's operational record; its values are not stored in Git, PR text, logs, or this document. The local file is mode 0600 and includes no service-account credential, private key, management token, or App Check debug token.

The submitDeletionCode HTTPS endpoint is intentionally empty in this local config because the Functions deployment and publication are not approved. Since endpoint is required by the page's config gate, email/code controls stay disabled, and Firebase Auth/App Check are not initialized; this local production-public client config cannot send to current production services. authEmulator and functionsEmulator are absent. Do not fill endpoint or enable a public page until the approved HTTPS function is deployed in asia-northeast1 and publication is separately approved. The example config remains demo-aske-only for emulator QA.

## Authentication and deletion scope

The email route uses Firebase Web Auth email-link sign-in with `inMemoryPersistence` (`Persistence.NONE`). It does not save the address, action URL, ID token, or deletion nonce in browser storage or cookies, analytics, URL, or application logs. The action URL stays in memory and the browser history/address bar is immediately replaced with the clean page path. The page asks the user to enter the same address after opening the link. It uses an account-enumeration-neutral message. A `UserCredential.additionalUserInfo.isNewUser === true` Auth user is deleted and signed out before any deletion callable is called. If creation metadata is missing, the client signs out and stops without calling a deletion function; it does not risk deleting an existing Auth user based on incomplete metadata. Existing profile/provider/email/UID and fresh-auth verification is repeated by PR #186 before issuing/confirming the nonce.

The user sees only the masked `accountHint`, then the deletion scope and a required explicit confirmation checkbox. Deletion covers the sharing display name, streak, friendships, invitations, Firebase sharing account, and linked credential. It does not delete device workout history, templates, settings, backups, or the other participant's account. Codes, email addresses, action links, ID tokens, and nonces are never put in URLs or logged by this page; code is sent only in a JSON POST body and its field is cleared after each attempt.

## Verification record

- Site PR #264 remains a draft on branch lh-kyoko/aske-web-account-deletion. Its Functions region fix is commit 0684940; the documentation/config handoff update is separate. No main or unrelated branch was changed.
- Aske PR #186's current head is 01228f9aa7f406e2a39916a5c53e3699b435575f and its validate/firebase CI checks passed. The site PR currently reports no CI checks and no reviews.
- Local production client settings were read through the Firebase Management API/App Check config handoff and written only to ignored config/aske/web-delete.js. Required browser-public fields are present, endpoint is empty, emulator overrides are absent, and no credential/debug token was included. A local config-gate check confirms empty endpoint disables the page before Firebase Auth/App Check initialization.
- With the demo-aske Auth, Functions, and Firestore emulators bound to loopback, actual Chrome verified both code deletion and email verification through explicit deletion. The email nonce expiry produced the localized expiry state, replaying the consumed Auth link produced a generic verification failure, successful deletion retained device workout history and the other account, and URL/storage checks passed. The CLI API-region mismatch that sent calls to us-central1 was fixed in PR #264 by using app.functions('asia-northeast1').
- Functions Emulator was tested with a custom local App Check provider; the emulator does not enforce production App Check attestation. Production reCAPTCHA Enterprise attestation, endpoint behavior, and real email delivery remain untested. No production endpoint, email, Firebase write, deployment, publication, or user-data operation was performed for this configuration task.

## Real-environment QA after deployment and publication approval

1. Keep endpoint empty and the page disabled until the approved submitDeletionCode HTTPS function is deployed in asia-northeast1 and the publication step is approved. Do not infer or construct an endpoint URL.
2. Use the approved lh.tools origin and its allowed Auth domain. Confirm the Web App Check registration uses the approved site key; do not create or use App Check debug tokens.
3. Before any email send, test browser App Check attestation and verify that the endpoint and Callable receive the SDK-managed tokens without recording headers, bodies, IDs, addresses, links, nonces, or deletion codes.
4. Only after separate approval for a test send, use a dedicated test account with an already linked recovery email. Confirm link sign-in returns to the same account, then check masked identity, consent gating, and explicit confirmation. Do not use ordinary users for QA.
5. Check expired nonce, reused/expired email link, generic failure, and successful deletion. Verify shared data is removed while device history and the other participant's account remain; do not log identifiers or secret values.



Callable invocations use the Firebase Functions SDK, which automatically attaches the Auth and App Check tokens when available ([Firebase callable functions](https://firebase.google.com/docs/functions/callable)); the code endpoint adds its App Check token in `X-Firebase-AppCheck` ([Firebase custom backend guide](https://firebase.google.com/docs/app-check/web/custom-resource)). The approved Web App, App Check registration, and lh.tools Auth domain are configured and read back per the Aske operational record. After separately approved Functions deployment/publication, set the exact deployed code endpoint and verify production App Check, exact-origin CORS, request-body log redaction, and retry-safe deletion behavior.
