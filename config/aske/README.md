# Aske Web deletion configuration

`web-delete.js` is intentionally ignored and must be supplied at build/hosting time. Copy `web-delete.example.js` for local emulator work, then set the demo project only with emulator endpoints. Never put production credentials in this repository or connect QA to production.

For an approved production setup, provide the Firebase Web App fields `apiKey`, `authDomain`, `projectId`, and `appId`; register a Firebase App Check Web app with reCAPTCHA Enterprise and provide its public site key as `appCheckSiteKey`; set `endpoint` to the deployed HTTPS `submitDeletionCode` endpoint in `asia-northeast1`. The endpoint must verify App Check, restrict CORS to `https://lh.tools`, rate-limit abuse, and redact request bodies from access/error logs. Those server-side controls are not present in the current Aske PR and must be implemented and verified before enabling the page.

The client initializes App Check before obtaining an App Check token and sends `X-Firebase-AppCheck` with the JSON POST. It does not place the code in a URL, referrer, console, analytics, or error message, and clears the field after each attempt. Missing configuration leaves submission disabled. Never use the emulator config on the public site.
