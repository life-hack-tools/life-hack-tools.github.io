# Aske Web deletion setup and verification

## Current integration contract

The approved integration branch for Aske is `feat/aske-account-recovery-deletion` at `9add9522a98831e6e53074f61ac432b8aa4a306f` (PR #186). Its available web endpoint is `submitDeletionCode`, accepting `{ code }` as a JSON POST; expected outcomes are 200 `{ status: 'deleted' }`, 202 `{ status: 'in_progress' }`, and 400 for invalid/expired/revoked codes. The current PR implementation enforces exact-origin CORS for `https://lh.tools` and verifies `X-Firebase-AppCheck` in production (the emulator bypasses that check). The code does not currently show IP-based rate limiting for this public endpoint. Do not claim that protection; review abuse limits before production use.

## Required hosting configuration

Populate ignored `config/aske/web-delete.js` from the example only in the deployment/QA environment. Required fields: Firebase Web App `apiKey`, `authDomain`, `projectId`, `appId`; Firebase App Check Web reCAPTCHA Enterprise `appCheckSiteKey`; and the deployed HTTPS `submitDeletionCode` `endpoint` in `asia-northeast1`. The Firebase Web App and App Check registration must use the approved Aske project. For isolated local QA only, use `demo-aske` Emulator endpoints; never use production project values. Missing values keep the submit button disabled. No production Web App values, site key, or endpoint were provided or changed in this task. The API source and deployment endpoint were inspected read-only; no production Firebase settings were changed.

Before enabling the public page, provide the registered Firebase Web App configuration and App Check Web site key for the approved project, confirm the deployed endpoint and HTTPS reachability, and verify production App Check, exact-origin CORS, request-body log redaction, and retry-safe deletion behavior. The current source verifies App Check and has exact-origin CORS. Review the absence of an explicit IP rate limit as an operational risk before enabling.

## Authentication method coverage

The current Aske PR implements email-link recovery by linking the verified email to the existing sharing UID, and supports recovery in the Aske app on another device. This Web page implements deletion by one-time code only; it does not send email links or delete directly from a linked-email session. An email address alone is not proof of a linked recovery account. A user without an active device, a pre-linked verified email, or a valid deletion code cannot be matched to an anonymous account for remote deletion.

## Data scope and privacy

Deletion covers the sharing display name, streak, friendships, invitations, rate-limit record, Firebase anonymous account, and any linked credentials handled by the sharing deletion endpoint. It does not delete device workout history, templates, settings, or backups, and does not delete another participant's account. Codes are sent only in a JSON POST body, never placed in URLs, referrers, analytics, or client logs. The field is password-masked and cleared after each attempt. Error responses shown to users are generic and do not identify an account or email.

## Verification record

- Implementation is limited to the existing dedicated site worktree `aske-web-account-deletion`; base site branch `feat/261-pitto-parking-video` remains untouched.
- No public Firebase Web App credentials, App Check site key, production endpoint, production Firebase configuration, real account, deployment, or publication were accessed or changed.
- Chrome headless status-path QA passed for all five server outcomes (invalid/expired, deleted, in-progress, generic failure, plus format rejection logic) in Japanese, English, and Vietnamese. Each attempted submission cleared the input and left the code out of the URL. Browser-access host was unavailable for a visible viewport inspection; a second heavy.sh interactive QA remained queued behind an unrelated long run. No real Firebase App Check provider or production endpoint was used.
